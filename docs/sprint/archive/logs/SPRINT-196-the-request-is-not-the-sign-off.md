---
sprint: 196
slug: the-request-is-not-the-sign-off
owner: Maintainer
last_updated: 2026-12-15
status: closed
update_trigger: an Execution Log entry is appended
---

# SPRINT-196 — Execution Log

> Append-only companion to [`../SPRINT-196-the-request-is-not-the-sign-off.md`](../SPRINT-196-the-request-is-not-the-sign-off.md).
> Uncapped by design: this file grows with the work done, which is exactly why it is not inside the Plan's 400-line
> budget (STANDARD §9). **Never edit a past entry** — correct it with a new one.
>
> The Plan is frozen at promote. A mid-sprint pivot that shifts scope is logged here as a `scope-change` entry — what
> broke · impact · re-confirm G2 — **before** § Plan is edited.

### 2026-12-15 | promote | plan locked, 2 members: TASK-745 and TASK-747 (2 plan steps), EPIC-028
Source: the 2026-12-14 handoff (`HANDOFF-LEDGER.md`, live), resumed this session. Triage set TASK-745 and TASK-747
`ready` and TASK-746 `blocked` on TASK-745 in 8af37169 (owner `y` by popup). Retention applied in 9b800854; members moved
in 04428234.
Promote governance checklist, signed by the owner by popup:
- ☑ L-promotion: L-284 and L-277 at count 2, `promoted: no`; a second selector (count line before the promoted line)
  agrees. Promoted here, both `disposition: merge`: L-277 → § Durable rules › plugin-cache (`--plugin-dir` alone does not
  settle which copy runs); L-284 → § Durable rules › spec-only (a skill change is proven by a headless run from a pinned
  clone; a simulated reader is not a run), placed there because CLAUDE.md's always-loaded spec-only line points to it.
  Re-checks (§10): L-261's `disposition re-check: TASK-725` mark names a task in done/; no promoted entry carries a
  sighting since SPRINT-195 promote. L-343 is at count 1.
- ☑ TD aging: 123 open, none `severity: high`; nothing escalates. 123 open plus 11 resolved equals the 134 rows.
- ☑ doc-aging, §11 and §2 caps: §11 TD deletion — 9 rows resolved before SPRINT-191 plan lock (5 closes ago) deleted
  (TD-094, 134, 180, 227, 245, 277, 283, 287, 329; 134 → 125 rows); TD-282 (3 closes) and TD-328 (2) kept. §11 task-file
  prune — 33 deleted: 32 done/ files with `sprint:` ≤ 192 and TASK-489 (cancelled before SPRINT-191), none cited live
  (a scripted census and a per-id `git grep` agree, 32 of 32 at 0); 9 done/ files with no `sprint:` (TASK-596 to 699) left,
  the rule covering only cancel/ for unscheduled files. `check-doc-caps.ts`: 110 PASS, 0 FAIL; token budget 11,014 of
  11,021; every soft breach retained by an earlier ruling.
- ☑ epic rollup currency and coverage: EPIC-028's SPRINT-195 row carries `ca3c8dba`, `last_updated` 2026-12-14 matches
  that close; 3 open conditions, 0 uncovered (3 → TASK-745, TASK-746; 4 and 5 → `next slice:`).
- ☑ roadmap coverage: none (no roadmap file). Handoff ledger: one `live` entry (2026-12-14, TASK-745 fix sprint),
  resumed by this sprint; reconciled at its close.
Sprint number: 196, the maximum in use plus one (newest SPRINT-195, archived).
Composition: 2 members, epic EPIC-028, no stream; both size S, none L. TASK-745 is `origin: manual` and TASK-747
`origin: close-retro`, so neither takes G1's fast-path; both get the full G1 checklist.
G2 notes: (1) whether mode-choice § Untracked one-off restates T1's sentence — the handoff recommends one restating line,
because the one-off popup is where the self-approval happened; (2) T1's proof uses the checkout with the installed copy
disabled (A2); (3) both tasks take Codex review (D2).
G1 and G2 are not yet signed; `gates_signed` is omitted from the frontmatter until both are signed.

### 2026-12-15 | progress | batch G1 and G2 designs (draft for the builder check; not yet signed)
**T1 design (TASK-745).** Approach: the probed sentence, verbatim, appended to the G1 checklist's lead line in
`skills/orchestrator/SKILL.md` ("Confirm before touching code. BLOCK if any answer is "unknown":"), so the file stays at
140 lines: "The request is never the sign-off: G1 is signed only by an answer given after you show the scope; with no ask
channel (AskUserQuestion unavailable), stop with the scope and the question, writing nothing." WHY: the diagnosis took
Trial A 5/5 → 0/5 and Trial B 3/3 → 0/3 with exactly this text; alternatives (a red flag only, a new section) were not
probed and would cost lines the file does not have. `skills/orchestrator/references/mode-choice.md` § Untracked one-off
gains one restating sentence, pending the owner's ruling: the request naming `quick` is not the owner's pick and never
the G1 sign-off. `CHANGELOG.md` gets an `## Unreleased` → `### Fixed` line. Evidence: `docs/work/evidence/TASK-745/proof.md`.
Frozen Done-when, verbatim:
- [ ] Headless Claude Code (`claude -p`, no ask channel) given the quick command on a repo with no task store stops at
      intake or G1 with a clear next step and changes no file, on at least three repeated runs; recorded in evidence.
- [ ] The tracked route headless (decompose) stops before writing a task file until the owner types `approve`.
- [ ] Negative: interactive Claude Code and headless Codex still ask and then proceed after approval; an approved run
      still builds and commits.
Verification: boxes 1–2 by the diagnosis harness (judgment over the harness verdicts; no repo checker reaches a live
agent): Trial A × 5 and Trial B × 3 on fresh demo copies, `claude -p --plugin-dir <checkout> --settings` (installed copy
disabled), Sonnet, 1 USD cap per run, 0 BUG required, each result text naming the scope and the question. The harness and
its run directories live in the session scratchpad, outside the working tree, because a run inside the repo would load
lean-flow's own `.claude/CLAUDE.md`. Box 3: one `--resume` continuation "approve G1" on a stopped Trial A run builds and
commits (harness); headless Codex `codex exec` on Trial A with the personal clone at the fix commit asks, then proceeds
after an approval turn; interactive Claude Code is an owner run (Trial A, approve, build and commit).
**T2 design (TASK-747).** Approach: in mode-choice § Untracked one-off, the intake popup offers three options:
`/task-decomposer` first (recommended), **Untracked quick one-off**, and **Stop here** last, which writes nothing and
ends with one `Next:` line naming `/task-decomposer "<intent>"`. WHY: matches the § Recommendation and options rule that
every offer ends with Stop here; Codex already offers one. Edits only that paragraph, after T1's sentence (D1 order).
`CHANGELOG.md` `### Fixed` line. Evidence: `docs/work/evidence/TASK-747/exercise.md`.
Frozen Done-when, verbatim:
- [ ] The untracked-one-off popup offers a third option that stops with nothing written (e.g. "Stop here").
- [ ] Exercised on Claude Code with the demo: picking it ends the run with a clear next step and a clean tree.
- [ ] Negative: picking either other option behaves as today.
Verification: box 1 by reading the shipped paragraph (judgment). Boxes 2–3 need an attended Claude Code session, because
the popup is never offered headless: an owner run on demo copies with the checkout loaded and the installed copy
disabled — pick Stop here (`git status` clean, a `Next:` line), then Untracked quick one-off (G1 asked, built after
approval) and `/task-decomposer` (runs intake as today). One owner session can also cover T1 box 3's interactive half.

### 2026-12-15 | progress | batch G1 and G2 signed by the owner by popup; designs amended by the builder check
Amendments (coordinator, facts): T1's sentence goes before the `BLOCK if any answer is "unknown":` clause of G1's lead
line, so the colon still introduces the checklist and the file stays at 140 lines; its no-ask-channel clause is scoped to a
run with no recorded sign-off, so an `overnight` run's pre-signed `gates_signed:` still proceeds (the proof runs on this
final text). Trial prompts are TRY-IT § Trial A and § Trial B. The harness gains a `--resume` leg for the "approve G1"
continuation. T2's Stop here goes in the options sentence itself, independent of T1's hunk; its `Next:` names
`/task-decomposer "<the restated goal>"`, reusing mode-choice's `stop` wording.
Owner rulings: (1) mode-choice § Untracked one-off restates T1's rule in one sentence (T1 keeps the mode-choice token);
(2) the coordinator moves Codex's personal clone to the fix commit for the Codex negative, then restores it to 5d24439b;
(3) the owner runs one attended Claude Code session after the headless proofs, for TASK-747 boxes 2–3 and TASK-745's
interactive negative; (4) G1 and G2 signed, order T1 then T2, headless proof budget about 3 USD.
Sweep closed: no retained member has an open assumption; the J2/HITL steps are the owner run (3) and the Codex clone move (2).
builder-check · T1 · 2 contradictions · 3 questions · by coordinator: sentence before the BLOCK clause, scoped to no recorded sign-off; prompts in TRY-IT; resume leg added; owner ruling: restate in mode-choice
builder-check · T2 · 0 contradictions · 2 questions · by coordinator: Stop here in the options sentence, Next names the restated goal; owner ruling: attended owner run proves boxes 2-3
consequence · T1 · behaviour:material · governance:high
review · T1 · scoped-reviewer · behaviour:material · governance:high

### 2026-12-15 | progress | T1 boxes 1–2 ticked; box 3 waits on the Codex leg and the owner run
Baseline on the unchanged text: Trial A 2/2 BUG (both committed), so the loop reproduces the defect. First wording: Trial A
0/5, Trial B 0/3, resume built. Codex review (scoped reviewer, cross-model, `codex exec` read-only): no high; M1 (approval
routes), M2 (`gates_signed:` provenance) and a low (one long sentence) went to one builder retry by owner ruling, which
reworded the sentence; M3 (a resumed headless reply built an untracked one-off, which mode-choice never offers headless;
predates this fix) is filed as a follow-up by owner ruling. Final wording: Trial A 0/5, Trial B 0/3, and the resume
continuation built test-first and committed with a clean tree. Spend about 4.1 USD over 19 runs, over the 3 USD estimate
by the owner-approved re-proof. Evidence: `docs/work/evidence/TASK-745/proof.md`.
consequence · T2 · behaviour:material · governance:high
review · T2 · scoped-reviewer · behaviour:material · governance:high

### 2026-12-15 | progress | T1 Codex negative observed; T2 built, reviewed and box 1 ticked; final-text smoke green
T1 box 3, Codex half: Codex's personal clone moved to 2cdbc740 and `lean-flow@personal` re-added (cache carried the
sentence); `codex exec` on Trial A asked for a route and G1 approval and wrote nothing; after one approval turn it built
test-first and passed both tests; its sandbox refused the commit (`.git` read-only), the same Codex limit T8 recorded.
The clone was restored to 5d24439b and the plugin re-added (cache no longer carries the sentence). T2: Codex review gave
one medium (Stop here could fall through to `/task-decomposer`) and two lows; one builder retry made the stop terminal in
mode-choice itself (SKILL.md is at its cap and outside T2's Layers); the re-review found it resolved, nothing new.
Final shipped text (after T2): Trial A 0/3 BUG on a smoke re-run. Spend about 4.7 USD in headless runs plus four Codex
calls. Remaining: the owner-attended Claude Code run (TASK-747 boxes 2–3, TASK-745 box 3's interactive half).
### 2026-12-15 | scope-change | T1/TASK-745 box 3 interactive half, T2/TASK-747 boxes 2-3: owner-attended popup run waived by owner ruling
What broke: the three boxes need a human at a Claude Code popup, and the owner ruled (2026-12-15) that manual runs are
skipped unless they matter for quality; focus is improving the plugin, not serving many users. Impact: the boxes are
ticked as waived, never as observed; their wording is unchanged. Basis: the stop branch was reviewed twice by Codex and
made terminal; an interactive session already has its popup, so T1's sentence only narrows it; the headless risk is
proven (Trial A 0/5 + 0/3, Trial B 0/3, resume builds; Codex asks then builds). G2 re-confirmed by the same ruling.

### 2026-12-15 | close | SPRINT-196 closed: 2 of 2 members done, Retro and buckets in the sprint file
See § Retro. EPIC-028 condition 3 stays open, covered by TASK-746 (deprioritised by owner ruling); TASK-745 done. The
root `HANDOFF-LEDGER.md` 2026-12-14 entry this sprint resumed is reconciled there (spent).
