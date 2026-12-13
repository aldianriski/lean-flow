---
sprint: 195
slug: the-second-session-first-slice
owner: Maintainer
last_updated: 2026-12-13
status: active
update_trigger: an Execution Log entry is appended
---

# SPRINT-195 — Execution Log

> Append-only companion to [`../SPRINT-195-the-second-session-first-slice.md`](../SPRINT-195-the-second-session-first-slice.md).
> Uncapped by design: this file grows with the work done, which is exactly why it is not inside the Plan's 400-line
> budget (STANDARD §9). **Never edit a past entry** — correct it with a new one.
>
> The Plan is frozen at promote. A mid-sprint pivot that shifts scope is logged here as a `scope-change` entry — what
> broke · impact · re-confirm G2 — **before** § Plan is edited.

### 2026-12-13 | promote | plan locked, 8 members: TASK-737 to TASK-744 (8 plan steps), EPIC-028
Source: the owner's v2.30.3 review bundle (review, checks, demo), recorded as `docs/research/second-session-review-prd.md`.
Owner rulings (popups): EPIC-028 absorbs EPIC-027's outside-trial condition; D2's pitch adopted; Kimi removed now; DeepSeek
Harness is the DeepSeek host, with Deep Code CLI documented; one sprint, host matrix last; C1 keeps the existence-only
TODO.md rule. Epic opened in 47b9ee1d; tasks filed in d2fe1a23 after one blind-pair intake round (Codex gpt-6.2-sol and a
Fable reviewer, both NOT CLEAR on r1, every high fixed in r2, owner approved r2). Members moved in b1270806.
Promote governance checklist, signed by the owner by popup:
- ☑ L-promotion: none. No entry at count ≥ 2 with `promoted: no`; a second selector (heading-entry fields) agrees. L-340 and
  L-341 are at count 1. Re-checks (§10): L-339 and L-219 carry no sighting since their SPRINT-194 rulings; L-261's
  `disposition re-check: TASK-725` mark names a task in done/.
- ☑ TD aging: 121 open (122 at SPRINT-194 promote, minus TD-328), none `severity: high`; nothing escalates. 121 open plus
  11 resolved equals the 132 rows. The resolved rows have not reached the three-sprint deletion age.
- ☑ doc-aging, §11 and §2 caps: `check-doc-caps.ts` 110 PASS, 0 FAIL; token budget 11,014 of 11,021; the one soft breach
  (`docs/research/slim-plugin-install.md`) is retained by an earlier owner ruling.
- ☑ epic rollup currency and coverage: EPIC-028 opened today, no member sprint before this one; 5 open conditions, all
  covered (1 to 3 by TASK-737 to TASK-744, joining now; 4 and 5 by `next slice:`). EPIC-027 closed and archived.
- ☑ roadmap coverage: none (no roadmap file). Handoff ledger: none live (the 2026-11-16 entry is spent).
Sprint number: 195, the maximum in use plus one (newest SPRINT-194, archived; filename and frontmatter parses agree).
Composition: 8 members, epic EPIC-028, no stream; 6 size S and 2 size M, none L; 32 open Done-when boxes. All are
`origin: decomposer`, so G1 takes the fast-path confirm. Bare gate at d2fe1a23: 224 pass, 0 fail.
G2 notes: (1) D1's shared-file order is the Plan order; (2) A1's caps are rechecked per task; (3) T7's manifest
directory name is provisional until G2 reads Antigravity's docs; (4) the release kind is ruled at the batch G2 (D3).
G1 and G2 are not yet signed; `gates_signed` is omitted from the frontmatter until both are signed.

### 2026-12-13 | handoff | start SPRINT-195: batch G1/G2 sweep, then T1 onward
handoff-status: live
handoff-path: C:\Users\HYPE AMD\AppData\Local\Temp\handoff-sprint-195-start.md
