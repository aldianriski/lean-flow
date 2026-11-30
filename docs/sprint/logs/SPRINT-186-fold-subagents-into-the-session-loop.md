---
sprint: 186
slug: fold-subagents-into-the-session-loop
owner: Maintainer
last_updated: 2026-11-30
status: active
update_trigger: an Execution Log entry is appended
---

# SPRINT-186 — Execution Log

> Append-only companion to [`../SPRINT-186-fold-subagents-into-the-session-loop.md`](../SPRINT-186-fold-subagents-into-the-session-loop.md). Uncapped by design:
> this file grows with the work done, which is exactly why it is not inside the Plan's 400-line
> budget (STANDARD §9). **Never edit a past entry** — correct it with a new one.
>
> Rendered at promote, in the same commit as `plan locked`; its first entry is the `promote` entry
> carrying the signed governance checklist.
>
> The Plan is frozen at promote. A mid-sprint pivot that shifts scope is logged here as a
> `scope-change` entry — what broke · impact · re-confirm G2 — **before** § Plan is edited.
> Its heading names every `Tn` it changes, and every path the entry names sits in one of those tasks' `Layers:` or `Cites:`.


### 2026-11-30 | promote | plan locked, 5 members: TASK-700 to TASK-704 (5 plan steps)
Owner rulings, verbatim. Intake: the owner typed "approve" on the Codex-reviewed draft (commit 1c04d283, 2 draft rounds), then "Promote these 5 now (Recommended)". Checklist sign-off: "Sign + render (Recommended)", on the question "Sign the SPRINT-186 governance checklist (L-255 retain again, no TD escalation, caps at edge noted as G2 constraints) and render the sprint? This is not the G1/G2 sign-off." Same popup: proof cap "15 USD (Recommended)" · builder "Inline by me + Codex review (Recommended)".
The coordinator ran `/lean-flow:lean-doc-generator promote` inline in the session (owner ruling 2 of 2026-11-30: no compaction summary and no worker ask, so no worker).
Promote governance checklist, signed by the owner by popup:
- ☑ L-promotion: one candidate with count 2 or more and `promoted: no`, L-255 (count 2); the entry-block parser and the `promoted: no` line selector agree. Disposition: retain, as ruled at SPRINT-185 (re-open on a third sighting); no new sighting since.
- ☑ TD aging: 122 open rows (row-header parse; a bare `status: open` grep reads 127, the 5 extra being prose quotes at lines 293, 294, 327). None is `severity: high`, nothing escalates. Not aged against 186: TD-320 (Sprint-184), TD-321 (2026-11-21), TD-322 to TD-325 (Sprint-185). Keep all open.
- ☑ TD deletion, §11: none due; the 7 resolved rows closed at Sprint-184 come due at Sprint-187.
- ☑ doc-aging, §11 and §2 caps: `check-doc-caps.ts` 107 PASS, no FAIL or WARN, rc 0. At the edge: `.claude/CONTEXT.md` 150 of 150 and the always-loaded token budget ~10941 of 11021 tokens; `orchestrator/SKILL.md` 140 of 140; `lean-doc-generator/SKILL.md` 138 of 140; CLAUDE.md 79 of 80. Recorded as A1. CHANGELOG rotation not due. No compression at promote.
- ☑ epic rollup currency: none. EPIC-025 is the only active epic; its SPRINT-172 and SPRINT-173 rows carry `close_commit` (51b651fd, b114943b).
- ☑ epic coverage: EPIC-025 has 1 open condition, covered by `→ next slice: workdoo sprint (Sprint B)`; 0 uncovered, no override. This sprint touches no active epic.
- ☑ roadmap coverage: none (no roadmap file).
- ☑ handoff ledger: none live; the one path's latest entry is `spent`.
Sprint number: 186, the maximum in use plus one, from `docs/sprint/`, `docs/sprint/archive/` and the INDEX (newest SPRINT-185, archived); the SPRINT-93x names in git history are eval fixtures, not rows. `.claude/worktrees/` is absent.
Composition: 5 members, no epic, no stream. W1 T1 (TASK-700); W2 T2 (TASK-701, `Depends-on: T1`), T3 (TASK-702, `Depends-on: T1`, shared-file sequence); W3 T4 (TASK-703, `Depends-on: T1 T3`); W4 T5 (TASK-704). Every blocker joins the sprint, so no state change. Commits: status move cedb5c1b. `promote-check` run on the real file before `plan locked`.
G2 notes: (1) A1: orchestrator SKILL.md edits net to zero lines; CONTEXT edits net to zero lines and tokens; run `check-doc-caps.ts` after each write. (2) A2: the dispatch preflight and worktree-base fixtures extract fenced blocks between anchors in dispatch.md; leave them intact. (3) T5: the coordinator launches each nested `claude -p`, serialised, one workdoo copy at a time, after merge-back; the owner approves each launch; the child's tool route is named at G2 (LEARNINGS § Durable rules › headless-proof-launcher); a run whose `Skill` call was blocked is void. (4) README, CHANGELOG and CONTEXT are coordinator-owned (D3). (5) Codex reviews each T1 to T4 diff on the cross-model route, at most two rounds.
G1 and G2 are not yet signed; `gates_signed` is omitted from the frontmatter until both are signed.

### 2026-11-30 | gate | batch G1 signed (fast-path), T1–T5
Owner popup, verbatim: "Scope unchanged, sign G1 (Recommended)" to "Batch G1 (fast-path, all five are origin: decomposer): is the scope of TASK-700..704 unchanged since your approve?". G1 passes for T1–T5 at 752d193f. G2 is not signed; `gates_signed` stays omitted until batch G2 is signed.
### 2026-11-30 | scope-change | T5 TASK-704 attribution box: Base-directory line replaces system/init
What broke: TASK-704's box "its `system/init` event shows the plugin loaded from the candidate checkout" cannot be met on the attended route, because an interactive session's transcript JSONL carries no `system/init` event (checked on motion-studio session 43c84d0d: no such record type). Found by the Codex G2 design review, round 1. Impact: only the evidence source changes; the attribution requirement stays. Owner ruling by popup, verbatim: "Use the Base-directory line (Recommended)". New wording: the skill invocations in each counted run's transcript show "Base directory for this skill:" under the candidate checkout `D:\Project\lean-flow\skills\`, and its Skill calls succeed. Re-confirm G2: carried into the batch G2 sign-off.
builder-check · T1 · 3 contradictions · 1 questions · coordinator settled facts and contradictions in design amendments A1-A19; intent questions to owner popup (attribution, P1 pass, spend)
builder-check · T2 · 0 contradictions · 2 questions · coordinator settled facts and contradictions in design amendments A1-A19; intent questions to owner popup (attribution, P1 pass, spend)
builder-check · T3 · 0 contradictions · 1 questions · coordinator settled facts and contradictions in design amendments A1-A19; intent questions to owner popup (attribution, P1 pass, spend)
builder-check · T4 · 2 contradictions · 1 questions · coordinator settled facts and contradictions in design amendments A1-A19; intent questions to owner popup (attribution, P1 pass, spend)
builder-check · T5 · 1 contradictions · 4 questions · coordinator settled facts and contradictions in design amendments A1-A19; intent questions to owner popup (attribution, P1 pass, spend)

### 2026-11-30 | g2 | batch G2 signed for T1 to T5 (owner popup, "Sign G2 + start W1 (Recommended)")
G1 stands at 752d193f. G2: the coordinator's design record (scratchpad `SPRINT-186-G2-design.md`, design steps plus amendments A1 to A19), settled after one batch builder-check reader (Sonnet, condition (c), ~72k tokens; lines above) and a Codex design review on the cross-model route (`gpt-6.2-astra`, read-only): round 1 NOT CLEAR (2 High: the ready-units passage still dispatched a routine task; attended transcripts carry no `system/init` for attribution; 4 Med), all fixed in A1 to A16; round 2 NOT CLEAR (2 High: a lone ready task still met step 3's per-task dispatch test; P1 could pass without the full brief), fixed in A17 to A19 as Codex named them; no round 3 (stop rule). Codex tokens: 22,408 and 24,585.
Owner rulings at the intent popup, verbatim: attribution "Use the Base-directory line (Recommended)" (scope-change above) · P1 pass "Pass at the proposal (Recommended)" · spend "15 USD, track as we go (Recommended)".
Coordinator rulings (settled facts): compaction summary = the session history opening with the harness's continued-from-a-previous-conversation summary; a fresh session started from a `/handoff` doc has none · the only "worker returns" draft-check wording is dispatch.md § Kept cell · adoption uses `ListAgents` + `SendMessage` with the full brief · the live checkout is `claude --plugin-dir D:/Project/lean-flow` at the commit holding T1 to T4 · trivial work needs no condition; only a dispatch names one.
Owner answer verbatim: "Sign G2 + start W1 (Recommended)".
consequence · T1 · behaviour:low · governance:high
review · T1 · scoped-reviewer · behaviour:low · governance:high

### 2026-11-30 | progress | T1 (TASK-700) done: fold by default shipped, Codex reviewed
worker · T1 · none (inline, coordinator) · session model · none
Built inline by the coordinator (D5): e63fcc5a (ADR-010 amendment, SKILL.md § Phases and step 3, dispatch.md), coordinator lines 8ef84a30 (CONTEXT, README, CHANGELOG). Codex code review (`gpt-6.2-astra`, cross-model code-review): round 1 Standards clear, Spec NOT CLEAR (High: step 3 ran a lone unit inline unconditionally; Med: the parallel test excluded units sharing a merged predecessor; Med: condition (e) had no routing action; Low: README/CHANGELOG lists incomplete). One bounded fix pass e75622d2 + e168f3d2. Re-review: all four RESOLVED; one new Med (condition (e) could hand a worker a decision) fixed in one clause in the done commit, no third review (revise loop). Codex tokens 19,098 and 11,350.
Checks: census 0 hits over skills/, CONTEXT, README; SKILL.md 140 lines; check-doc-caps 0 FAIL, token budget ~10977 of 11021; dispatch-preflight and worktree-base fixtures all green; orchestrator-store fixtures 42 pass.
Files Changed rows (T1): docs/adr/ADR-010-model-dispatch-role-tiers.md · skills/orchestrator/SKILL.md · skills/orchestrator/references/dispatch.md.
consequence · T2 · behaviour:low · governance:high
consequence · T3 · behaviour:low · governance:high
review · T2 · scoped-reviewer · behaviour:low · governance:high
review · T3 · scoped-reviewer · behaviour:low · governance:high

### 2026-11-30 | progress | T2 (TASK-701) and T3 (TASK-702) done, Codex reviewed jointly
worker · T2 · none (inline, coordinator) · session model · none
worker · T3 · none (inline, coordinator) · session model · none
W2 ran T2 then T3 inline (D5), although the two units are disjoint and condition (b) admits a fan-out: the owner's D5 ruling builds inline. T2 6724a5ea (both Worker-route lines, both brief openings, dispatch.md § Kept cell, the two worker-first reader lines); T3 c214cacc (builder-check.md step 1, packet, prompt; SKILL.md G2 line); coordinator CHANGELOG e265ee91, a8c5c963. Codex joint review (`gpt-6.2-astra`): T2 NOT CLEAR (Med: the trigger could read as dispatching on an explicit ask on a host without resumable subagents), T3 CLEAR with two Lows. Fix pass 75ff3b4b (capability gate first in all four places) and 8e5411e6 (condition (c) named in the reader spawn's description; the fallback's plural kept, correct for a batch). T2 re-review: VERDICT CLEAR. Codex tokens 16,158 and 8,153.
Checks: line counts 130 / 138 / 140; record-line fixtures 93 pass; night-run.md unchanged since plan_commit; tick writer re-ran check-sprint-by-reference (6 pass) and check-layers-completeness (15 pass).
Files Changed rows: T2 skills/task-decomposer/SKILL.md · skills/task-decomposer/references/intake-brief.md · skills/lean-doc-generator/SKILL.md · skills/lean-doc-generator/references/promote-brief.md · skills/orchestrator/references/dispatch.md; T3 skills/orchestrator/references/builder-check.md · skills/orchestrator/SKILL.md.
consequence · T4 · behaviour:low · governance:high
review · T4 · scoped-reviewer · behaviour:low · governance:high

### 2026-11-30 | progress | T4 (TASK-703) done, Codex reviewed
worker · T4 · none (inline, coordinator) · session model · none
Built inline (D5): a1960db9 (coordinator.md opening, § 1 trigger and lane definition, § 2 proposal with the full brief and adoption via `ListAgents` + `SendMessage`, the work-rule brief item, § 9 pointer; SKILL.md line 79 routing); coordinator lines 4d4581a0 (README, CHANGELOG). Codex review (`gpt-6.2-astra`): Standards clear; Spec NOT CLEAR, one Med (the proposal popup lost its "why"), fixed in the next commit; re-review VERDICT CLEAR. Codex tokens 9,379 and 7,218.
Checks: SKILL.md 140 lines; negative census over `skills/` shows no line labelling an `Agent` dispatch as a lane.
Files Changed rows (T4): skills/orchestrator/references/coordinator.md · skills/orchestrator/SKILL.md.
### 2026-11-30 | scope-change | T2 T3 Layers correction: T2's done commit carried TASK-702's ticks
What broke: commit 78983f55 (`sprint(186) T2: tick the boxes … move TASK-701 to done`) staged the whole work store with `git add -A` after TASK-702's boxes were also ticked, so T3's ticks rode in T2's commit; the off-host gate on e8d110f3 failed `layers observed` (240 pass, 1 fail) naming `docs/work/review/TASK-702-run-one-builder-check-reader-per-g2-batch.md` under T2. Impact: attribution only; no content is wrong and T3's evidence stands. Correction: T2's `Layers:` line gains that exact path (a live declaration, corrected per task); history is not rewritten. Re-confirm G2: not needed, no design change. Learning candidate at close (edit-safety (a): stage per task, never `git add -A` over another task's writes).

### 2026-11-30 | progress | off-host gate green after T1 to T4 (pre-proof check)
Off-host gate (`gate-remote.ts`, coordinator's own call) on e8d110f3: `bun test` 643 pass 0 fail; `QA-CHECK: 240 pass, 1 fail` (layers observed, the T2 staging slip above). After the correction 86f408d8: `bun test` 643 pass, 0 fail (rc 0); `qa-check: QA-CHECK: 241 pass, 0 fail (rc 0)`. T5 proof worktrees staged in D:\Research\workdoo at 884d897 (`s186-p1-1`, `s186-p1-2`, `s186-ad-1`, `s186-ad-2`, `s186-p2-1`, `s186-p2-2`); the owner runs each session (owner popup: "Start now, P1 first (Recommended)").
### 2026-11-30 | scope-change | T5 TASK-704 attribution box: a run with no Skill call is attributed by its plugin load and reads
What broke: the box asks for a "Base directory for this skill:" line, which only a Skill call prints. The four headless runs (P1 ×2, adoption ×2) loaded their procedure by reading coordinator.md and made no Skill call, so they have no such line. Their transcripts do show the plugin entry `lean-flow@inline` at D:\Project\lean-flow in the init event, and the coordinator.md Read at D:/Project/lean-flow/skills/orchestrator/references/. Impact: only the evidence source widens for runs with no Skill call; runs with Skill calls keep the Base-directory line. Owner ruling by popup, verbatim: "Widen by scope-change (Recommended)". New wording: a run with Skill calls shows the Base-directory line under D:\Project\lean-flow\skills\ and its Skill calls succeed; a run with none shows `lean-flow@inline` at D:\Project\lean-flow in its init event, and every lean-flow file it reads sits under that checkout. Re-confirm G2: not needed, no design change.

### 2026-11-30 | progress | T5 (TASK-704) done: the fold holds on a consumer repo
worker · T5 · none (inline, coordinator; P2 sessions owner-run) · session model · none
Proof in D:\Research\workdoo at 884d897 from the live checkout. P1 ×2 and adoption ×2 headless: 0 Agent calls, a separate-session proposal with reason and full brief, and one full-brief SendMessage read from the receiver transcript. P2 ×2 attended (owner): intake, promote and sprint-bulk as main-session Skill calls; every popup from the main session; README edits by the main session; one Agent call per run (G2 builder check, condition (c), Sonnet); SPRINT-006 PLAN_EXHAUSTED in both. Against motion-studio lane 93732c4e: Agent 10 → 1, owner-answer relays 43 → 0. Not counted: the void run (Agent disallowed) and the untracked-stream run. Evidence: docs/work/evidence/TASK-704/counts.md (65d1a42a and the done commit).
Spend: about 21 USD against the 15 USD cap (D6). Headless about 5.0 by cost rows; P2 about 8.6 and 7.6, estimated from tokens because the attended sessions wrote no cost row. The overrun was found at tally, after both P2 runs finished; live P2 spend could not be read. Retro candidate: estimate an attended run's spend from its transcript tokens during the run, not after.
Revert: all six s186 worktrees and branches removed; workdoo main status clean apart from the pre-existing untracked .claude/worktrees/; sessions and integration untouched. Two empty folders held by an open process remain, for the owner to delete.
Files Changed rows (T5): docs/work/evidence/TASK-704/counts.md.

### 2026-11-30 | close | Retro written, buckets routed, SPRINT-186 closed
System-verify on 408b0df5 (off-host, `QA_FULL=1`): `QA-CHECK: 241 pass, 0 fail`, `bun test` 643 pass, 0 fail. `check-sprint-by-reference.ts --close`: 12 pass, 0 fail. Retro in the sprint file; TD-326, L-332 and L-333 filed, L-045 count +1.
