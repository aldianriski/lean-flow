---
sprint: 188
slug: front-door-one-pitch-short-readme-tagged-release
owner: Maintainer
last_updated: 2026-12-01
status: active
update_trigger: an Execution Log entry is appended
---

# SPRINT-188 — Execution Log

> Append-only companion to [`../SPRINT-188-front-door-one-pitch-short-readme-tagged-release.md`](../SPRINT-188-front-door-one-pitch-short-readme-tagged-release.md). Uncapped by design:
> this file grows with the work done, which is exactly why it is not inside the Plan's 400-line
> budget (STANDARD §9). **Never edit a past entry** — correct it with a new one.
>
> Rendered at promote, in the same commit as `plan locked`; its first entry is the `promote` entry
> carrying the signed governance checklist.
>
> The Plan is frozen at promote. A mid-sprint pivot that shifts scope is logged here as a
> `scope-change` entry — what broke · impact · re-confirm G2 — **before** § Plan is edited.
> Its heading names every `Tn` it changes, and every path the entry names sits in one of those tasks' `Layers:` or `Cites:`.


### 2026-12-01 | promote | plan locked, 3 members: TASK-707 to TASK-709 (3 plan steps), EPIC-027
Owner rulings, verbatim. Intake: goals from the Codex and Fable adoption reviews ("First useful result fast,README front door,Slim install,3 outside users"; "One epic (Recommended)"; quick fixes "File as the first task (Recommended)"); EPIC-027 "Activate + decompose front door (Recommended)"; releases "v2.29.0 + every MINOR after (Recommended)"; homepage "Leave it empty (Recommended)"; draft "approve (Recommended)" after two Codex draft rounds (commit 43be2d72). Triage: no changes; "Promote 707+708+709 (Recommended)". Checklist sign-off: "Sign + apply dispositions (Recommended)", on the question "Sign the SPRINT-188 governance checklist and render the sprint? This is not the G1/G2 sign-off."
The coordinator ran promote inline from the repo's own `skills/lean-doc-generator/SKILL.md` (installed plugin 2.29.0 = repo manifest).
Promote governance checklist, signed by the owner by popup:
- ☑ L-promotion: three candidates with count 2 and `promoted: no` (an awk entry parser and a Python block parser agree): L-255 → retain, no new sighting · L-295 → promoted, disposition merge into LEARNINGS § Durable rules › edit-safety (the escaping-layer line) · L-303 → promoted, disposition move-to-reference into `docs/development/setup.md` § Validate. Applied in b18f0e57.
- ☑ TD aging: 123 open rows (row-header parse), none `severity: high`, nothing escalates.
- ☑ TD deletion, §11: none due (no row is `status: resolved`).
- ☑ doc-aging, §11 and §2 caps: `check-doc-caps.ts` 109 PASS, no FAIL or WARN, rc 0. At the edge: `.claude/CONTEXT.md` 150 of 150 (A1); CLAUDE.md 79 of 80; always-loaded budget ~10977 of 11021 tokens. CHANGELOG rotation not due.
- ☑ epic rollup currency: EPIC-025's member rows carry `close_commit`; EPIC-027 has no closed member.
- ☑ epic coverage: EPIC-025 1 open, covered by `→ next slice: workdoo sprint (Sprint B)`; EPIC-027 4 open, the front door covered by TASK-707, TASK-708, TASK-709 and the other three by `→ next slice:` marks; 0 uncovered.
- ☑ roadmap coverage: none (no roadmap file).
- ☑ handoff ledger: none live.
Sprint number: 188, the maximum in use plus one (newest SPRINT-187, archived). `.claude/worktrees/` is absent.
Composition: 3 members, epic EPIC-027, no stream. W1 T1 (TASK-707), T3 (TASK-709); W2 T2 (TASK-708, `Depends-on: T1`). Every blocker joins, so no state change. Commits: promotions b18f0e57 · status move 8342e99a. `promote-check` 10 pass, 0 fail on the real file before `plan locked`.
G2 notes: (1) T1: the owner picks the sentence; the GitHub About allows 350 characters. (2) T2: name each moved section's destination and prune `docs/` from Layers; rule on deleting "Upgrading to 2.x". (3) T3: the tag and release are public writes. (4) Each diff takes a Codex review on the cross-model route, at most two rounds.
G1 and G2 are not yet signed; `gates_signed` is omitted from the frontmatter until both are signed.
