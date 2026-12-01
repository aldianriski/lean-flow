---
sprint: 188
slug: front-door-one-pitch-short-readme-tagged-release
owner: Maintainer
last_updated: 2026-12-01
status: closed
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

### 2026-12-01 | gate | batch G1 signed (fast-path), T1–T3
Owner popup, verbatim: "Scope unchanged, sign G1 (Recommended)" to "Batch G1 (fast-path; all three tasks met the intake grill): is the scope of TASK-707, 708 and 709 unchanged since your approve?". G1 passes for T1–T3 at a2217b6b. G2 is not signed; `gates_signed` stays omitted until batch G2 is signed.
### 2026-12-01 | scope-change | T2 TASK-708 Layers: docs/ becomes GUIDE.md, the guide sits beside README
What broke: T2's Plan `Layers:` held `docs/` as a placeholder for the moved README sections. STANDARD's per-feature sibling rule places a sibling doc beside its core file, and README sits at the root, so the guide is root `GUIDE.md` (owner ruling below). Impact: `docs/` leaves T2's `Layers:` and `GUIDE.md` joins it; `docs/work/evidence/TASK-708/` stays. No Done-when text changes. Re-confirmed in the G2 sign-off below.
builder-check · T1 · 1 contradictions · 1 questions · coordinator settled facts and contradictions in design amendments A1-A7; intent questions to owner popup (sentence, README destination and deletions, public writes)
builder-check · T2 · 4 contradictions · 5 questions · coordinator settled facts and contradictions in design amendments A1-A7; intent questions to owner popup (sentence, README destination and deletions, public writes)
builder-check · T3 · 0 contradictions · 4 questions · coordinator settled facts and contradictions in design amendments A1-A7; intent questions to owner popup (sentence, README destination and deletions, public writes)

### 2026-12-01 | g2 | batch G2 signed for T1 to T3 (owner popup, "Sign G2 + start (Recommended)")
G1 stands at a2217b6b. G2: the coordinator's design record (scratchpad `SPRINT-188-G2-design.md`, designs plus amendments A1 to A7), settled after one batch builder-check reader (Sonnet, condition (c), ~70k tokens; lines above).
Owner rulings at the intent popup, verbatim: sentence "Fable's (Recommended)" · README "GUIDE.md + delete 2 (Recommended)" · public writes "Approve all three (Recommended)".
Coordinator rulings (settled facts): STANDARD §2 footnote ¹ on the README is guidance, since `S2.R-README` checks only the anti-SSOT rule and the footer line, and it endorses moving deep detail into linked docs; T2 moves seven sections verbatim and deletes only the two the owner ruled (A1) · README is 592 lines today, and section ranges are re-read at build time (A3) · the tag step becomes deployment-guide step 4 (A6) · the sentence (133 chars) is plain text on the README's first prose line (A5).
Owner rulings recorded for TASK-708 box 3: delete "Upgrading to 2.x" (no 1.x user besides the maintainer; history stays in CHANGELOG and ADR-046) and "Design principles" (repeats CLAUDE.md § Design Principles and ADR-001).
Public writes approved: the GitHub About and topics (T1), tag v2.29.0 at 83e6eb39 with a GitHub release (T3), and a push of main for T2's screenshot (which also publishes the local commits since 125fc0d4); each follows its task's Codex review.
Owner answer verbatim: "Sign G2 + start (Recommended)".
consequence · T1 · behaviour:low · governance:low
review · T1 · scoped-reviewer · behaviour:low · governance:low
consequence · T3 · behaviour:low · governance:low
review · T3 · scoped-reviewer · behaviour:low · governance:low

### 2026-12-01 | progress | W1 done: T1 (TASK-707) and T3 (TASK-709), Codex reviewed
T1, commit 2bc23195: the owner's sentence is the README's first prose line and the `description` of all four manifests (grep 1 hit each; JSON parses; versions unchanged; manifest lockstep PASS). Then the approved public write: `gh repo edit` set the GitHub About to the sentence and added six topics; the homepage stays empty (read back with `gh repo view`). Codex R1 CLEAR. TASK-707 4 of 4, done.
T3, commit 7e641943: deployment-guide.md gains step 4 "Tag and release (every MINOR or MAJOR)" and its verify line names the tag as the second signal; rollback-guide.md drops "no release tags exist". Codex R1 CLEAR on the diff and the commands. Then the approved public writes: annotated tag v2.29.0 at 83e6eb39, pushed; GitHub release v2.29.0 with the CHANGELOG block as notes (https://github.com/aldianriski/lean-flow/releases/tag/v2.29.0). TASK-709 3 of 3, done.
consequence · T2 · behaviour:low · governance:low
### 2026-12-01 | scope-change | T2 TASK-708 Layers: add .claude/CONTEXT.md and docs/deployment/deployment-guide.md for two pointer fixes
What broke: moving "The loop" to `GUIDE.md` left two live pointers aimed at the README: `.claude/CONTEXT.md` line 15 "(Diagram → README.)" and `docs/deployment/deployment-guide.md` line 20, whose consistency check names README as where the loop diagram must agree. Impact: one-word pointer fixes, no line-count change (CONTEXT stays 150 of 150; A1 holds, since no section moves into it). Both paths join T2's `Layers:`. ADR-049's "README § Upgrading to 2.x" is a dated decision record and is left as written. No Done-when text changes.
review · T2 · scoped-reviewer · behaviour:low · governance:low

### 2026-12-01 | progress | T2 (TASK-708) done: a 167-line README front door and a root GUIDE.md, Codex reviewed
Commits b681c222, 2ba14cfe, 880f6091. README 592 → 167 lines: the benefit sentence at line 5, Quickstart and the paste prompt on the first screen, then the before/after, the six failure modes in one line each, the skills table, what it does not do, Learn more, Provenance and License. Seven sections moved verbatim into root `GUIDE.md` (212 of 212 non-blank lines, bar four planned fixes: modes four, the conformance example illustrative, requirements naming all three agents and sh/bun). "Upgrading to 2.x" and "Design principles" deleted by owner ruling. Two pointers follow the loop diagram to GUIDE.md (CONTEXT line 15, deployment-guide line 20), logged by scope-change first.
Codex (cross-model route): R1 NOT CLEAR, one High (the shortened /humanizer row dropped audit-first, EN↔ID and the host glossary); restored; R2 CLEAR. Fresh reader (Sonnet, only the first 60 lines): who, what and one-skill-alone answered correctly; it noted G1/G2, sprint-bulk and TASK-NNN as undefined terms (input for the short-path slice). Owner-approved push of main (125fc0d4..b681c222). The first 1280×800 screenshot showed the prompt cut at the bottom edge and overflowing; the badges and nav moved out of the hero and the prompt wraps to three lines (2ba14cfe, pushed); the second screenshot shows the sentence and the whole prompt. TASK-708 6 of 6, done.

### 2026-12-01 | progress | system verify FAIL, then fixed: the template-count check reads README.md
Off-host gate on 10729fb5: `QA-CHECK: 244 pass, 2 fail` (tmpl-core, tmpl-total: "no claim found in README.md"), `bun test` 643 pass. Cause: `scripts/lib/check-count-claims.sh` reads README.md for "34 canonical doc templates … = 36 total", and that line moved to GUIDE.md with the Architecture section. TASK-708 box 6's verify note ("the only ones that read README.md") came from a census of `qa-check.sh` alone and was wrong; the box's outcome (install steps and adopter commands kept, the two footer legs green) still holds. Fix b4247dbd: the README's `/lean-doc-generator` row states the count. Re-run on b4247dbd: `QA-CHECK: 246 pass, 0 fail`, `bun test` 643 pass, 0 fail.

### 2026-12-01 | close | Retro written, buckets routed, SPRINT-188 closed
System-verify on b4247dbd (off-host, QA_FULL=1): `QA-CHECK: 246 pass, 0 fail`, `bun test` 643 pass, 0 fail. `check-sprint-by-reference.ts --close`: 8 pass, 0 fail. Rollup: run · 13 of 13 DoD ticked; 3 of 3 members done; terminal state PLAN_EXHAUSTED. Retro and its routing → the sprint file § Retro: Shipped → CHANGELOG [Unreleased] · Tech debt → TD-327 · Follow-ups → none · Learnings → L-251 count 4. EPIC-027: condition 1 (front door) ticked, closed by SPRINT-188; 3 of 4 open. No handoff entry in this log.
