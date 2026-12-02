---
sprint: 189
slug: short-path-and-slim-install
owner: Maintainer
last_updated: 2026-12-02
status: active
update_trigger: an Execution Log entry is appended
---

# SPRINT-189 — Execution Log

> Append-only companion to [`../SPRINT-189-short-path-and-slim-install.md`](../SPRINT-189-short-path-and-slim-install.md). Uncapped by design:
> this file grows with the work done, which is exactly why it is not inside the Plan's 400-line
> budget (STANDARD §9). **Never edit a past entry** — correct it with a new one.
>
> Rendered at promote, in the same commit as `plan locked`; its first entry is the `promote` entry
> carrying the signed governance checklist.
>
> The Plan is frozen at promote. A mid-sprint pivot that shifts scope is logged here as a
> `scope-change` entry — what broke · impact · re-confirm G2 — **before** § Plan is edited.
> Its heading names every `Tn` it changes, and every path the entry names sits in one of those tasks' `Layers:` or `Cites:`.


### 2026-12-02 | promote | plan locked, 5 members: TASK-710 to TASK-714 (5 plan steps), EPIC-027
Owner rulings, verbatim. Intake: "Short path + slim install (Recommended)" ("One sprint, two independent streams built in parallel. Slim install opens with a research spike on how a GitHub install can ship only the plugin. Outside trials wait until both land."); tasks written by the decomposer and committed in f0543618; "Promote now (Recommended)". Members: "All five in one sprint (Recommended)". Gates: "Two passes (Recommended)". The PATCH bump through `/release-patch` inside TASK-713 was approved earlier by the owner's typed `approve` of the intake draft (TASK-713's Done-when names it), so D3 stands.
Checklist sign-off, question "Sign the SPRINT-189 promote checklist? Learnings: L-251 (count 4): merge one clause into its existing edit-safety rule ('census every reader of a changed file across scripts/ and evals/, not qa-check.sh alone'), net-zero length. L-255 (count 2): retain, no new sighting. Tech debt: 124 open rows, none high, hold all. Doc caps: 109 pass, 0 fail (CONTEXT.md 150/150, CLAUDE.md 79/80). Epics: both rollups current; EPIC-027 condition 2 gets marked TASK-710/711/714 and condition 3 TASK-712/713/714. No roadmap. No live handoffs." Answer: "Sign it (Recommended)".
Promote ran from a resumable worker (the coordinator relayed the popups), reading the repo's own `skills/lean-doc-generator` (repo v2.29.0; the installed cache is 2.28.0 and was not used).
Promote governance checklist, signed by the owner by popup:
- ☑ L-promotion: one candidate with count >= 2 and `promoted: no` (L-255, by an awk entry parse), plus L-251, already promoted, which reached count 4 at SPRINT-188 and carried the placement question. L-255 → retain, no new sighting (pointer line extended: again at SPRINT-189). L-251 → disposition merge into LEARNINGS § Durable rules › edit-safety: the run-every-check line now says to census every reader across `scripts/` and `evals/`, not `qa-check.sh` alone, and reads ×4.
- ☑ TD aging: 124 open rows (row-header parse; a created-sprint cross-parse agrees; 78 low · 25 minor · 13 medium · 8 trivial), none `severity: high`, nothing escalates. Every row but TD-327 is aged and held. TD-327 (GUIDE.md repeats the template count, no check reads it) is named in T1.
- ☑ doc-aging, §11 and §2 caps: `check-doc-caps.ts` 109 PASS, no FAIL or WARN, re-run after the L-251 edit (token budget ~10978 of 11021). At the edge: `.claude/CONTEXT.md` 150 of 150 (A1); CLAUDE.md 79 of 80. No row is `status: resolved`, so no TD deletion is due; CHANGELOG rotation not due.
- ☑ epic rollup currency: EPIC-025 and EPIC-027 rollups current (`check-epic-archive.ts`).
- ☑ epic coverage: 4 open conditions (EPIC-025 1, EPIC-027 3), all covered, 0 uncovered. EPIC-027 condition 2 re-marked → TASK-710, TASK-711, TASK-714; condition 3 → TASK-712, TASK-713, TASK-714; condition 4 keeps `next slice: outside trials`.
- ☑ roadmap coverage: none (no roadmap file).
- ☑ handoff ledger: none live.
Sprint number: 189, the maximum in use plus one (newest SPRINT-188, archived). `.claude/worktrees/` is absent.
Composition: 5 members, epic EPIC-027, no stream. W1 T1 (TASK-710), T3 (TASK-712); W2 T2 (TASK-711, Depends-on T1); W3 T4 (TASK-713, Depends-on T2, T3); W4 T5 (TASK-714, Depends-on T4). Every blocker joins, so no state change; T4 and T5 keep `state: blocked` on the owner's pick and push. Epic row appended, `member_sprints` updated. Commits: moves 58e92971 · plan locked (the commit carrying this entry).
G2 notes: (1) T1: census every reader of README.md and GUIDE.md including `scripts/lib/check-count-claims.sh`; TD-327. (2) T2: the owner runs the clock; fix files join Layers by a logged correction. (3) T3: the owner picks the mechanism; the real `~/.claude` stays untouched. (4) T4: public, irreversible effect on existing installs; the push is owner-only; re-tier at G2 if `conformance.sh` is edited. (5) Review-round cap 2. (6) Two gate passes (D6): batch G1 and G2 for T1 to T3 at sprint start; G2 for T4 and T5 after the owner's mechanism pick.
G1 and G2 are not yet signed; `gates_signed` is omitted from the frontmatter until all five are signed.
builder-check · T1 · 2 contradictions · 0 questions · coordinator amended the design: the Quickstart names the decomposer's approve and picking the quick one-off if a sprint is offered; box 6 rests on check-count-claims and the qa-check footer legs (the two evals use README.md as a fixture string only)
builder-check · T2 · 1 contradictions · 3 questions · the v2.29.0 tag and release are on origin, so the run uses the published release; seed repo, install start and run time go to the owner popup
builder-check · T3 · 1 contradictions · 0 questions · brief names skills/lean-doc-generator/templates/RESEARCH.md.template and forbids claude plugin without CLAUDE_CONFIG_DIR

### 2026-12-02 | gate | batch G1 signed (fast-path), T1 to T3
All three are `origin: decomposer`; scope unchanged since the owner's typed `approve` of the intake draft (rev 2) and the promote sign-off. Out of scope this pass: T4 and T5 design (D6), outside trials, TD-327, any CONTEXT.md edit.

### 2026-12-02 | g2 | batch G2 signed for T1 to T3, pass 1 of 2 (owner popup, "Sign G1+G2 (Recommended)")
Shared files: README.md and GUIDE.md are T1's now and T4's later (D2); T3's prototypes run only in an isolated worktree. T1 (inline, S docs edit owned by the coordinator): the Quickstart becomes Install · Your first change (`/orchestrator quick`: intake questions, type `approve`, pick the quick one-off if a sprint is offered, sign G1, then the change is made, checked and committed) · Words you'll see (skill, G1/G2, TASK-NNN, three lines at most); README lines 25 to 44 move verbatim to a new GUIDE.md section `## Run the whole loop`; box 6 rests on `check-count-claims.sh` and the qa-check footer legs (the two evals use README.md only as a fixture string, so they are not proof). T2: seed repo clinic-ab (owner popup "clinic-ab (Recommended)"), copied via `git archive` with docs and agent files stripped; start by uninstalling lean-flow from the owner's Claude Code (owner popup "Uninstall, then reinstall (Recommended)"); the owner runs it in this session after T1 lands (owner popup "This session, after T1 (Recommended)"); timestamps come from the session transcripts. T3: one Sonnet worker in an isolated worktree, `claude plugin` only under a scratch `CLAUDE_CONFIG_DIR`; baseline of the real config captured before dispatch (`claude plugin list`, marketplace list, cache listing) for box 7; the recommendation is reviewed inline and the owner picks at T4's G2. `gates_signed` stays omitted until T4 and T5 are signed (D6).
### 2026-12-02 | scope-change | T1/TASK-710 Layers: add skills/task-decomposer/SKILL.md and skills/orchestrator/references/mode-choice.md. What broke: Codex R1 on T1 found that after intake approve the decomposer offers only Promote now / Stop here (task-decomposer SKILL.md:75), so a named /orchestrator quick cannot reach the build without a sprint, and the Quickstart's 'pick the quick one-off' describes a choice v2.29.0 never shows. Impact: the hand-off gains a Build it now (quick one-off) option returning quick for an eligible singleton under orchestrator intake that named quick; owner popup 'Fix the skill now, inside T1' (2026-12-02). No Done-when changes. G2 re-confirmed by that ruling; T2's run on published v2.29.0 will meet the old hand-off, recorded as its friction.
consequence · T1 · behaviour:material · governance:high
review · T1 · scoped-reviewer · behaviour:material · governance:high

### 2026-12-02 | progress | T1 (TASK-710) done: the Quickstart is one short path, Codex reviewed
README § Quickstart: Install · Your first change (`/orchestrator quick`, then `approve`, Build it now, G1, the change, its check and a local commit) · a three-line glossary; README 167 → 163 lines. The conducted and step-by-step blocks moved verbatim to GUIDE.md § Run the whole loop (15 of 15 lines). Codex R1 NOT CLEAR (blocking: the decomposer's hand-off offered only Promote / Stop, so the documented quick one-off did not exist); owner ruled "Fix the skill now, inside T1"; scope-change logged first; task-decomposer step 7 gains Build it now (quick one-off) for an eligible singleton under orchestrator intake that named `quick`, and mode-choice.md makes that returned `quick` the Backlog routing's explicit one-off. Codex R2 CLEAR. Fresh reader (final text): first command and all four terms correct; its open points (how G1 is signed, what "checks it" runs, the branch) are input for T2. Census (L-251): README readers = check-count-claims and the qa-check footer legs, both PASS; prose-density's 5 dense lines in task-decomposer are pre-existing.
consequence · T3 · behaviour:low · governance:low
review · T3 · self-review · behaviour:low · governance:low

### 2026-12-02 | progress | T3 (TASK-712) done: the spike recommends a release branch; the owner picked it
One Sonnet worker in an isolated worktree on bb9c5bc0 built a control and seven variants with real `claude plugin install` from `file://` git sources, each under its own scratch `CLAUDE_CONFIG_DIR` (CLI 2.1.334, no login). Control 3,042 files / 52.6 MB; `node_modules` (1,041 files, 36.5 MB) comes from Claude Code's dependency step on package.json + bun.lock. Slim variants 96 to 99 files / 0.71 to 0.85 MB, all loading 16 skills; update arrives only on a version bump (2.29.0 → 2.29.1 verified). Note: docs/research/slim-plugin-install.md (soft cap 158 > 130, for the next promote's doc-aging). Owner G2 popup: "(ii) Release branch (Recommended)", "No, run it from a checkout (Recommended)", "Script + push-message line (Recommended)"; coordinator, in scope: spec/CHANGELOG.md not shipped, Codex and Kimi stay full-repo. Real config before/after: plugin list, marketplace list and cache listing identical. Scratch dir D:/scr-lf712 (and %TEMP%/lfscr) left for the owner to delete: a safety check blocked the removal. T4's G2 (pass 2) waits on T2.
### 2026-12-02 | scope-change | T2/TASK-711 run method: owner popup 'Hybrid (Recommended)' (2026-12-02). The coordinator runs the README install prompt headless in the trial repo, timed from its transcript (TASK-706 precedent); the owner runs the gated part (/orchestrator quick, approve, G1) in a new interactive session. Elapsed = install + the owner's part, both from transcripts. Why: approve and G1 are human gates a headless run cannot answer faithfully. Box 2's 'the owner follows ... from the install command' is read as the install prompt being run by an agent, as the Quickstart itself says; this reading is the owner's ruling, recorded before the run.
consequence · T2 · behaviour:low · governance:low
review · T2 · self-review · behaviour:low · governance:low

### 2026-12-02 | progress | T2 (TASK-711) done: C2 met on published v2.29.0 in 4 min 54 s
Trial repo D:/Research/lf-trial-clinic-1 (clinic-ab @ e8acc6c, docs stripped). Install prompt headless 04:46:25 to 04:47:14 (0.25 USD); the owner's `/orchestrator quick "close the clinic on Sundays ..."` 04:48:47, one G1 popup answered 04:49:54, test-first build, all Go and web checks green, commit 8db9848 at 04:52:52: 4 min 54 s run time, 6 min 27 s wall. No blocking friction. F1: the session skipped decomposer intake and offered an untracked one-off inside G1 (G1 recorded in the commit message), so the README's approve / TASK file / Build it now steps did not appear → TD-328, owner ruling at T4's G2. F2: Build it now unproven on a real run. Evidence docs/work/evidence/TASK-711/run-1.md. clinic-ab unchanged; lean-flow 2.29.0 reinstalled in the owner's config. T5's timed re-run is not needed.
