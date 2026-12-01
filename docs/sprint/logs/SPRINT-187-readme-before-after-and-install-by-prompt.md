---
sprint: 187
slug: readme-before-after-and-install-by-prompt
owner: Maintainer
last_updated: 2026-12-01
status: active
update_trigger: an Execution Log entry is appended
---

# SPRINT-187 — Execution Log

> Append-only companion to [`../SPRINT-187-readme-before-after-and-install-by-prompt.md`](../SPRINT-187-readme-before-after-and-install-by-prompt.md). Uncapped by design:
> this file grows with the work done, which is exactly why it is not inside the Plan's 400-line
> budget (STANDARD §9). **Never edit a past entry** — correct it with a new one.
>
> Rendered at promote, in the same commit as `plan locked`; its first entry is the `promote` entry
> carrying the signed governance checklist.
>
> The Plan is frozen at promote. A mid-sprint pivot that shifts scope is logged here as a
> `scope-change` entry — what broke · impact · re-confirm G2 — **before** § Plan is edited.
> Its heading names every `Tn` it changes, and every path the entry names sits in one of those tasks' `Layers:` or `Cites:`.


### 2026-12-01 | promote | plan locked, 2 members: TASK-705 and TASK-706 (2 plan steps)
Owner rulings, verbatim. Intake: the owner picked "I1 Before/After README,I2 Install-by-prompt" from the ayghri/i-have-adhd scan (commit 281a127f, Codex-reviewed, R2 CLEAR); tasks filed in 9fd0262e; then typed "Promote". Checklist sign-off: "Sign + delete 7 TD rows (Recommended)", on the question "Sign the SPRINT-187 promote governance checklist and render the sprint? This is not the G1/G2 sign-off."
The coordinator ran promote inline from the repo's own `skills/lean-doc-generator/SKILL.md`: the installed plugin is 2.28.0 and the repo 2.29.0, so the cached copy was stale (CLAUDE.md plugin-cache rule).
Promote governance checklist, signed by the owner by popup:
- ☑ L-promotion: one candidate with count 2 or more and `promoted: no`, L-255 (count 2); an awk entry parser and a Python block parser agree (312 entries). Disposition: retain, as ruled at SPRINT-185 and 186; no new sighting.
- ☑ TD aging: 123 open rows (row-header parse; a bare `status: open` grep reads 128, the 5 extra being prose quotes, as at SPRINT-186). None is `severity: high`, nothing escalates. Not aged against 187: TD-326 (Sprint-186), TD-322 to TD-325 (Sprint-185). Keep all open.
- ☑ TD deletion, §11: 7 rows resolved at Sprint-184 came due (TD-288, 291, 293, 315, 317, 318, 319). Deleted on owner approval in c190200d; ids stay retired.
- ☑ doc-aging, §11 and §2 caps: `check-doc-caps.ts` 108 PASS, no FAIL or WARN, rc 0. At the edge: `AGENTS.md` 11 of 12 (recorded as A1, binds T2); `.claude/CONTEXT.md` 150 of 150; `orchestrator/SKILL.md` 140 of 140; CLAUDE.md 79 of 80; always-loaded budget ~10977 of 11021 tokens. Neither task touches the last four. CHANGELOG rotation not due.
- ☑ epic rollup currency: none. EPIC-025 is the only active epic; its SPRINT-172 and SPRINT-173 rows carry `close_commit`.
- ☑ epic coverage: EPIC-025 has 1 open condition, covered by `→ next slice: workdoo sprint (Sprint B)`; 0 uncovered, no override. This sprint touches no active epic.
- ☑ roadmap coverage: none (no roadmap file).
- ☑ handoff ledger: none live; the one path's latest entry is `spent`.
Sprint number: 187, the maximum in use plus one, from `docs/sprint/` and `docs/sprint/archive/` (newest SPRINT-186, archived). `.claude/worktrees/` is absent. Task ids 705 and 706 derived from the store maximum 704; the TASK-98xx and TASK-9999 hits in `git grep` are fixture mentions.
Composition: 2 members, no epic, no stream. W1 T1 (TASK-705); W2 T2 (TASK-706, `Depends-on: T1`, shared-file sequence on `README.md`). Commits: TD deletion c190200d · status move a0368da0. `promote-check` run on the real file before `plan locked`.
G2 notes: (1) T1: the owner picks the scenario (bug through `/diagnose`, or feature through G1/G2). (2) T2: rule `AGENTS.md` section vs `INSTALL.md` (A1 cap, A2 audience), and whether the proof installs from GitHub after a push or from the local checkout. (3) Both tasks change the adopter-facing README, so each diff takes a Codex review on the cross-model route, at most two rounds.
G1 and G2 are not yet signed; `gates_signed` is omitted from the frontmatter until both are signed.
