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
