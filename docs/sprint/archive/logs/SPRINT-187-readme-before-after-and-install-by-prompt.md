---
sprint: 187
slug: readme-before-after-and-install-by-prompt
owner: Maintainer
last_updated: 2026-12-01
status: closed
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

### 2026-12-01 | gate | batch G1 signed (full checklist), T1–T2
Both members are `origin: manual`, so the full G1 checklist ran (no fast-path). Owner popup, verbatim: "Sign G1 (Recommended)" to "Batch G1 for SPRINT-187: is the scope right? T1 = a before/after example under 'Why lean-flow' (README only). T2 = a paste-into-your-agent install prompt at the top of Quickstart. Out of scope: other README changes, translations, CI, version bump or push." G1 passes for T1–T2 at 107664ed. G2 is not signed; `gates_signed` stays omitted until batch G2 is signed.
### 2026-12-01 | scope-change | T2 TASK-706 Layers: drop AGENTS.md, INSTALL.md chosen at G2
What broke: T2's Plan `Layers:` declared `AGENTS.md` and `INSTALL.md` in advance, with G2 to choose. STANDARD §2's `AGENTS.md` row ("thin pointer to `.claude/CLAUDE.md`, never duplicated instructions") rules install steps out of it, and the owner ruled "New INSTALL.md" at G2. Impact: `AGENTS.md` leaves T2's `Layers:`; `INSTALL.md` stays. No Done-when text changes; A1 (the `AGENTS.md` cap) is moot. Re-confirmed in the G2 sign-off below.
builder-check · T1 · 2 contradictions · 2 questions · coordinator settled facts and contradictions in design amendments A1-A7; intent questions to owner popup (scenario, install file, proof route)
builder-check · T2 · 4 contradictions · 3 questions · coordinator settled facts and contradictions in design amendments A1-A7; intent questions to owner popup (scenario, install file, proof route)

### 2026-12-01 | g2 | batch G2 signed for T1 and T2 (owner popup, "Sign G2 + start T1 (Recommended)")
G1 stands at 107664ed. G2: the coordinator's design record (scratchpad `SPRINT-187-G2-design.md`, designs plus amendments A1 to A7 and the round-1 rulings), settled after one batch builder-check reader (Sonnet, condition (c), ~73k tokens; lines above). The reader's T1 question count includes the scenario; its T2 counts include the install-file reading (A5) and the proof route.
Owner rulings at the intent popup, verbatim: T1 scenario "Feature (Recommended)" · install file "New INSTALL.md" · proof "You push, then test (Recommended)".
Coordinator rulings (settled facts): the "after" side quotes no output, only shipped commands and gates with what each skill does (A1, A2) · the prompt points at `INSTALL.md` for the agent it is; README § Quickstart points to `INSTALL.md` (TASK-706 box 2's "the README section points to it") · `docs/development/setup.md:21` stays valid by one hop through Quickstart and is left untouched · box 4 is checked on `INSTALL.md` (0 hits for `.claude/CLAUDE.md` · `CONTEXT.md` · `LEARNINGS`).
Owner actions added (A7): after T2 commits, push (this also ships v2.29.0); uninstall lean-flow (`claude plugin uninstall lean-flow@lean-flow` + `claude plugin marketplace remove lean-flow`); paste the prompt into a fresh Claude Code session in an empty folder; start a new session and run `/prime`. "The agent installs" means the agent runs the two `claude plugin` commands; Codex and Kimi take judgment ticks from their written steps (A6, accepted with the proof route).
Owner answer verbatim: "Sign G2 + start T1 (Recommended)".
consequence · T1 · behaviour:low · governance:low
review · T1 · scoped-reviewer · behaviour:low · governance:low

### 2026-12-01 | progress | T1 (TASK-705) done: README before/after shipped, Codex reviewed
Commit 11289180: a two-column Before | After table under `## Why lean-flow` (README lines 50-83; Quickstart at 119), the feature scenario "add password reset". The After side quotes no output: only shipped commands and gates with what each skill does (G2 A1, A2). Built inline by the coordinator. Codex on the cross-model route (`gpt-6-astra`, read-only): R1 NOT CLEAR, one High (the brief lacked the shipped "Self-review" lines); R2 with `orchestrator/SKILL.md:85`, `:90` and `dispatch.md:143` pasted: CLEAR, no new High. One R2 launch failed before running (the brief had a byte-cut UTF-8 character from `cut -c`); rebuilt with full lines. TASK-705 4 of 4 boxes ticked, moved to done.
consequence · T2 · behaviour:low · governance:low
review · T2 · scoped-reviewer · behaviour:low · governance:low

### 2026-12-01 | progress | T2 (TASK-706) built and Codex reviewed; its install proof waits for the owner's push
Commit e811dfb1: new root `INSTALL.md` (§3 YAML header) takes README's three install subsections, moved verbatim but for the planned wording fix; README `## Quickstart` opens with the paste prompt pointing at INSTALL.md, then links it with the three spellings. Built inline by the coordinator. Codex on the cross-model route (`gpt-6-astra`, read-only): R1 CLEAR, no findings. Boxes 1, 2 and 4 ticked; TASK-706 moved to review.
Parked T2 box 3 pending the owner's push and paste test: the agent reads INSTALL.md from GitHub, so the proof needs this commit pushed; unblock = the owner pushes, uninstalls lean-flow, pastes the prompt into a fresh Claude Code session in an empty folder, then starts a new session and runs `/prime`. Nothing else is held.

### 2026-12-01 | progress | off-host gate green on 04c0a78d before the owner's push
Off-host gate (`gate-remote.ts`, coordinator's own call, QA_FULL=1) on 04c0a78d: `QA-CHECK: 239 pass, 0 fail` (rc 0), `bun test` 643 pass, 0 fail (rc 0). The local launcher was stopped by Claude Code's low-memory reaper after it had shipped the bundle; the VPS run finished on its own and the verdict was read from `/tmp/lf-gate-04c0a78d-30384.{qa,bun}.rc` and the logs, not rerun. Skips: 15, all `skip (absent)` doc-cap rows, no budget skip. SPRINT-186's system-verify read 241 pass; the 2-check difference is not explained here and holds no FAIL.

### 2026-12-01 | progress | T2 (TASK-706) done: the install prompt works on a fresh install
Owner instruction, verbatim: "Execute by you, i approve, im in away and remote cant run syntax" (to the question of who pushes and tests). The coordinator pushed `main` (c5748f2a..1c772f1b, 52 commits incl. v2.29.0), uninstalled lean-flow and its marketplace, then ran the README prompt headless in a new scratch repo (session e41168d8, 0.22 USD) and `/lean-flow:prime` in a second new session (322ced17, 0.24 USD). Evidence: `docs/work/evidence/TASK-706/install-proof.md` (commit e19014a4). The park on box 3 is cleared: its unblock condition (push, uninstall, paste, new session, `/prime`) is met, run headless instead of attended because the owner was away. TASK-706 4 of 4 boxes ticked, moved to done. The owner's Claude Code now has 2.29.0.

### 2026-12-01 | close | Retro written, buckets routed, SPRINT-187 closed
System-verify on 11da4013 (off-host, QA_FULL=1): `QA-CHECK: 239 pass, 0 fail`, `bun test` 643 pass, 0 fail. `check-sprint-by-reference.ts --close`: 6 pass, 0 fail. Rollup: run · 8 of 8 DoD ticked; 2 of 2 members done; terminal state PLAN_EXHAUSTED. Retro and its routing → the sprint file § Retro: Shipped → CHANGELOG [Unreleased] · Tech debt → none · Follow-ups → none · Learnings → L-334 new, L-295 and L-303 bumped to count 2. No epic, so no rollup. No handoff entry in this log, so nothing to reconcile.
