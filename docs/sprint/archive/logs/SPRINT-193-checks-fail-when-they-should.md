---
sprint: 193
slug: checks-fail-when-they-should
owner: Maintainer
last_updated: 2026-12-13
status: active
update_trigger: an Execution Log entry is appended
---

# SPRINT-193 — Execution Log

> Append-only companion to [`../SPRINT-193-checks-fail-when-they-should.md`](../SPRINT-193-checks-fail-when-they-should.md). Uncapped by design:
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

### 2026-12-13 | promote | plan locked, 6 members: TASK-725 to TASK-729 and TASK-736 (6 plan steps), no epic
Owner rulings, verbatim. Hand-off: "Promote Sprint A now (Recommended)". Checklist: "Sign (Recommended)". L-255: "why we have
option retain? if promote will be proper and useable ? i need proper verdict for this, from codex also", then the matcher
"Ride the must-FAIL tick (Recommended)". L-261: "this also same", then "Re-check: TASK-725 (Recommended)". The SOP fix: "makesure
that sop for promote learning we can improve like that", filed as TASK-736 and approved by typed `approve`.
Promote ran inline in the coordinator session from the 2.30.1 cache; the repo is at 2.30.1, and dist was republished at
2.30.1 earlier this session (c625bc7f, v2.30.0 tagged).
Promote governance checklist, signed by the owner by popup:
- ☑ L-promotion: one candidate by the entry parse (count ≥ 2, promoted: no), L-255, count 2, which a second selector agrees on.
  It sat unpromoted through eight promotes, SPRINT-185 to SPRINT-192, under `disposition: retain`. Session and Codex verdicts
  matched: §10 never lets a second occurrence pass unpromoted, and `retain` names where a promoted rule stays, not a deferral.
  L-255 → promoted, disposition merge, into `.claude/CLAUDE.md` § Anti-Patterns, spec-only line (a retained fixture or sample is
  first run red on the unchanged code, and its tick shows that run); matcher: the must-FAIL tick evidence. Listed in the
  spec-only durable rule's learnings. TASK-736 fixes the procedure that let it slip.
- ☑ Re-checks (§10): L-261, promoted, count 9, seen at SPRINT-190 system verify after its SPRINT-190 review. Ruled
  `disposition re-check: TASK-725`: TASK-722 put its class into `record-line precheck`, but precheck reads the working copy.
  No other promoted entry has a sighting since its review; no other open re-check mark.
- ☑ TD aging: 119 open, none `severity: high`, nothing escalates.
- ☑ doc-aging, §11 and §2 caps: `check-doc-caps.ts` 0 FAIL, 0 WARN. Token budget 11,014 of 11,021 after the L-255 merge, 7
  tokens of headroom: the next rule placed in CLAUDE.md or CONTEXT.md must replace text (TD-006's dedup pass). CHANGELOG
  rotation current.
- ☑ epic rollup currency and coverage: EPIC-027 current; 1 open condition, covered by `next slice:`. This sprint advances no epic.
- ☑ roadmap coverage: none (no roadmap file). Handoff ledger: none live.
Census after the rulings: 141 promoted of 318 headers by the anchored `[status: promoted]` header parse. The pointer-line
parse reconciles to it: 137 `**L-NNN → promoted` lines plus L-144's `promoted: yes` form make 138, and the other 3 (L-111,
L-142, L-143) carry a promoted header over a body `promoted: no`, a mismatch that predates this sprint, left for close to file.
Sprint number: 193, the maximum in use plus one (newest SPRINT-192, archived; filename and frontmatter parses agree).
Composition: 6 members, no epic, no stream, none size L. TASK-725 to TASK-729 and TASK-736 are `origin: decomposer`, intake
reviewed (Fable and blind Codex, then Codex R2 CLEAR; TASK-736 by Fable and blind Codex, both CLEAR), so G1 takes the
fast-path confirm. Members moved in c6c0ea5a and 73cbd2d5.
G2 notes: (1) reproduce first, per D3; (2) the shared-file order in D1; (3) T2's reclassification needs no checked reason
(owner ruling at intake); (4) T4's binding (an end-of-run marker or another rule) is open at G2.
G1 and G2 are not yet signed; `gates_signed` is omitted from the frontmatter until both are signed.
Each task's consequence line is written at its G2, when review depth is decided; the expected classes are material and high
for T1 to T4, so each owes an independent review.
### 2026-12-13 | scope-change | T5/TASK-729 box 1 reads push command unchanged, by owner ruling
What broke: TASK-729's box 1 said that with no runbook the gate is unchanged, while box 2 has the no-runbook gate say that
publishing is the owner's step. Owner ruling at G2 (popup, "Add the status line (Recommended)"): the no-runbook gate keeps
its push command and gains the status line, so box 1 now says the push command is unchanged, matching its Negative box.
Impact: one phrase in box 1, no scope change. G2 re-confirmed in the same pass.
### 2026-12-13 | scope-change | T1 T2 Layers pruned to the files their G2 designs change
G2 leaves T1's corpus-refs checker unchanged (its function already takes a root), and leaves T2's record writer, the
review-scoping reference and the changelog unchanged (no write-time refusal; the shipped reference already says depth
follows consequence). Those tokens leave the two Layers lines so none sits unused at close (L-240). D1's orderings for the
record writer and the changelog then involve no T2 commit. Impact: fewer files, no criterion changes.
### 2026-12-13 | progress | G1 and G2 signed for T1 to T6; Codex builds T1 to T4, T5 and T6 inline
Owner rulings, verbatim (popups): build route "Codex builds, Claude reviews (Recommended)"; T5 Done-when "Add the status
line (Recommended)"; gates "Sign and build (Recommended)". G1 took the fast path: all six members are origin decomposer and
their scope is unchanged since the intake approval.
Designs (full records in the G2 packet; summarised here):
- T1: precheck copies the index's docs tree into a temporary root and runs every content check there, with git reads kept
  on the real repository for that one spawn; staged names still come from the real index; the temporary root is removed
  and a failed copy refuses.
- T2: the latest review per task is compared with the task's latest consequence line, a lower class failing as a
  downgrade; an unknown depth fails; a member in the cancel folder with no attributed commit owes no review in either
  absent branch, and the exemption fails closed without git.
- T3: tick-box resolves the sprint before it writes; zero or several matches refuse with the file unchanged.
- T4: a per-run id passed by the wrapper; the gate unsets it for its children and prints its run line after its own
  verdict, before a red exit; the wrapper and the remote runner both require the bound verdict, and the wrapper also
  requires exit 0 and no signal.
- T5: with a runbook the push gate points to its release steps and names its Verify section; without one the push command
  stays and a "prepared, not published" status line is added; the changelog entry never says released.
- T6: one clause on the promote review line: a count 2 or higher entry is promoted that promote, and retain for a learning
  means a promoted rule stays where it is; the cap-row retain stays valid.
Build route: T1 to T4 by Codex in worktrees (T1, then T2 and T3; T4 in parallel with T1), each reviewed by a scoped Sonnet
reviewer for its governance-high classification; T5 and T6 built inline and reviewed by Codex. Each task first shows its
probe case failing on the unchanged code (D3). Consequence lines are written at each task's review, with its review line.
builder-check · T1 · 2 contradictions · 1 questions · settled by coordinator: attribution reads staged names and the snapshot Plan; git reads stay on the real repo for T2's exemption; real-run and gate-verdict evidence named
builder-check · T2 · 0 contradictions · 4 questions · settled by coordinator: exemption silences both absent branches; latest of each wins (owner ruling); unknown depth is not graded further; Cites confirmed on cancelled blocks
builder-check · T3 · 1 contradictions · 0 questions · settled by coordinator: real run is a SPRINT-193 tick; the L-338 fixture pins the after-tick policy
builder-check · T4 · 0 contradictions · 2 questions · settled by coordinator: the gate script spawns qa-check directly; the run line prints before a red exit
builder-check · T5 · 2 contradictions · 0 questions · settled: owner ruling adds the status line (scope-change); the gate names the runbook's Verify heading
builder-check · T6 · 0 contradictions · 2 questions · settled by coordinator: line 845 at c6c0ea5a is L-255's; count 2 or higher implies nothing for count 1
### 2026-12-13 | progress | T5 done: release-patch's push gate hands off to the repo's runbook and says prepared
TASK-729, built inline in 0686c8c8. Reproduced first (D3): the gate's single line was `git push origin <branch>`, the line
followed when 2.30.0 and 2.30.1 reached main with dist left at 2.29.1. Codex R1 NOT CLEAR: the gate named a fixed
"release steps" section, which the bundled runbook template calls Deploy flow, so a consumer was sent to a missing section;
fixed in the one bounded retry by naming the runbook's own headings. Codex R2 CLEAR. Exercise on two scratch repos: the
bundled template rendered Deploy flow and its Verify heading; no runbook rendered the old push command plus the status line.
The installed plugin still serves the old text, so the exercise applied the edited text by reading, not through the skill.
consequence · T5 · behaviour:material · governance:low
review · T5 · scoped-reviewer · behaviour:material · governance:low
### 2026-12-13 | progress | T6 done: promote never lets retain defer a count-2 learning
TASK-736, built inline in 155e435c. Reproduced first (D3): the old line listed retain among the dispositions with no tie to a
promoted entry, which is how L-255 sat at count 2 through eight promotes. Codex CLEAR in one round; its exercise rejected
L-255's former line and accepted L-170's promoted line and a cap-dispositions retain row. Found while building: the L-255
merge at plan lock had taken CLAUDE.md's spec-only line to 462 characters; split in 66a51f41 (the gate's density run misses
it, TD-330), and CLAUDE.md now sits at its 80-line cap, so the next rule placed there must replace a line.
consequence · T6 · behaviour:low · governance:high
review · T6 · scoped-reviewer · behaviour:low · governance:high
### 2026-12-13 | scope-change | T4/TASK-728 Layers gain the conformance-line fixture harness
What broke: the real `bun run gate` on T4's commit 25892310 went red, 234 pass and 2 fail. The conformance-line harness pins
that qa-check's verdict print is the last statement before its exit; T4's binding deliberately prints the run line between
them, so the guard's contract changes with the design and its harness must follow. The second fail is a typecheck error in
T4's own new test. Impact: one evals file joins T4's Layers; no criterion changes. The guard is updated to the new contract
(the verdict print is followed only by its run-id print and the exit), never squeezed onto one line to pass. G2 re-confirmed.
### 2026-12-13 | progress | T4 done: the QA verdict binds to the outer run, after one fix for reds T4 introduced
TASK-728, built by Codex in a worktree and landed in 25892310. Reproduced first (D3): the 16 new tests fail on the unchanged
scripts, every pre-existing test stays green there. Scoped Sonnet review CLEAR on both axes, one evidence gap (the real gate
run). That run, on 25892310, went red: 234 pass and 2 fail, a typecheck error in the new test and the conformance-line guard,
which pinned the verdict print as the last statement before the exit. I had committed on the targeted tests alone, so a red
gate reached history for one commit. Fixed in 63343e9b under a scope-change (0e0ef38f): the guard pins the new contract and
still reddens on a seeded extra line, 13 of 14 with the sibling cases green, seed cmp-checked and parsing. bun run gate then
236 pass, 0 fail, bound to its run id. D1 order note: T4 landed its debt-ledger edit before T2, the reverse of D1, since T4
finished first; T2 builds on top.
consequence · T4 · behaviour:material · governance:high
review · T4 · scoped-reviewer · behaviour:material · governance:high
consequence · T1 · behaviour:material · governance:high
### 2026-12-13 | progress | T1 done: the coordinator precheck judges the staged snapshot
TASK-725, built by Codex in a worktree, landed in 25e5d4ac. Reproduced first (D3): the 7 new harness cases fail on the
unchanged code, their sibling controls stay green. Scoped Sonnet review R1 NOT CLEAR on evidence only (the real-artifact
run); R2 CLEAR after it. Real run on this log: T1's owed-review consequence line staged with a review line unstaged; the new
precheck FAILs both absent findings, the d1669026 precheck PASSes on the identical state; the working copy was then
restored (its hash equals the index blob). bun run gate 236 pass, 0 fail before and after T1 landed. D4: T1 changes the
precheck TASK-724 measures, inside its ten-close window, so TASK-724's count annotates this fix from here on. Lows for the
close: no staged-delete, staged-rename or CRLF snapshot fixture; corpus refs read git from the snapshot when TMPDIR sits
inside a work tree; the temp root can survive an interrupt.
review · T1 · scoped-reviewer · behaviour:material · governance:high
### 2026-12-13 | progress | T2 done: review-depth compares a review with its task's consequence line
TASK-726, built by Codex in a worktree, landed in 95a26290. Reproduced first (D3): 14 new cases fail on the unchanged
checker while every pre-existing fixture and every cancelled-but-built control stays green. Scoped Sonnet review R1 NOT CLEAR:
(A) a scoped review with missing or miscased classes escaped the downgrade check; (B) attribution missed the merge subject
form, which 96 commits here use; plus two Lows (comma-split Task trailers, an unexpanded trailer atom on old git). The one
bounded retry fixed all four with 11 more must-FAIL fixtures, each red on the previous code; R2 CLEAR. Fixtures green under
sh and dash; bun run gate 236 pass, 0 fail with T2 landed. Lows for the close: the shell attribution copies
check-layers-observed's attribute() by hand and can drift; a miscased class value fails under a downgrade name.
consequence · T2 · behaviour:material · governance:high
review · T2 · scoped-reviewer · behaviour:material · governance:high
### 2026-12-13 | progress | T3 done: a tick refuses a sprint stamp that resolves to zero or several files
TASK-727, built by Codex in a worktree, landed in 53c03873. Reproduced first (D3): on the unchanged tick-box the 0- and
2-match cases fail (6 checks) and the other 120 stay green. Scoped Sonnet review CLEAR in one round. Real member: TASK-727's
own ticks resolved SPRINT-193 to one file and ran both checks. The first full gate truncated on host time (557 s against the
520 s default budget, 5 harnesses unrun, reported as TRUNCATED, not as a verdict); the raised-budget rerun was 236 pass,
0 fail. Lows for the close: tick-box's `.md` pattern sits in a template literal, so its dot matches any character (older than
this sprint); the header's exit comment does not name the new refusal.
consequence · T3 · behaviour:material · governance:high
review · T3 · scoped-reviewer · behaviour:material · governance:high
### 2026-12-13 | handoff | close SPRINT-193 and prepare v2.30.2 in a fresh session
handoff-status: live
handoff-path: C:\Users\HYPE AMD\AppData\Local\Temp\handoff-sprint-193-close.md
### 2026-12-13 | handoff | reconciled at close -- learnings and debt filed, Retro notes in the sprint file, release and Sprint B already durable
Learnings → L-339 count 2, an L-219 failed sighting, L-340. Reviewer Lows → TD-332 to TD-334; the L-111, L-142, L-143 mismatch →
TD-335 (read at close: collapsed headings with no pointer line, not a body `promoted: no`); TD-330 seen again. Retro notes → the
Retro. Release and push → the sprint's Owner-action line plus `/release-patch`; Sprint B → TASK-730 to TASK-735 in the backlog.
handoff-status: spent
handoff-path: C:\Users\HYPE AMD\AppData\Local\Temp\handoff-sprint-193-close.md
### 2026-12-13 | close | SPRINT-193 closed: 6 of 6 delivered, 25 of 25 DoD, PLAN_EXHAUSTED; Retro and buckets in the sprint file
System verify at 35b4ff4e (VPS, QA_FULL): QA-CHECK 245 pass, 0 fail; `bun test` 671 pass, 0 fail. `check-sprint-by-reference
--close` at 62ec3129: 14 pass, 0 fail. Buckets: Shipped → CHANGELOG [Unreleased] (T1 to T4 under Fixed, maintainer tooling;
T5, T6 and L-255 under Changed) · Tech debt → TD-332 to TD-335, TD-330 sighting · Follow-ups → none · Learnings → L-339 (count 2),
L-219 failed sighting, L-340. No epic to roll up.
