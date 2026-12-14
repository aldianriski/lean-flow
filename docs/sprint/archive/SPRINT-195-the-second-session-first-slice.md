---
sprint: 195
slug: the-second-session-first-slice
epic: EPIC-028
owner: Maintainer
last_updated: 2026-12-14
status: closed
close_commit: ca3c8dba
plan_commit: aaecdc76
gates_signed: G1,G2 @ 5c307703
update_trigger: sprint execute/close events
---

# SPRINT-195 — The Second Session, First Slice

> **Theme:** the v2.30.3 outside review found one writer defect, a first page that promises more than the first command
> does, two first-run surprises and an ambiguous next step. This sprint fixes those, swaps the host set the owner ruled,
> ships the orders demo that rehearses a second session, and ends with the owner observing every host. It puts
> EPIC-028's promise on solid ground before any outside developer is asked to try it.

## Scope

**In:** tick-box refuses an unusable `sprint:` stamp · Kimi removed · prime advises closing a finished sprint · a lone
`TODO.md` is explained with a standalone route · D2's pitch and a fully qualified first command · the orders demo in
`examples/` · Antigravity added, DeepSeek Harness and Deep Code CLI by skills folder · a published host matrix and an
observed second-session run.
**Out (deferred):** EPIC-028's outside trials and day-7 reuse check (no testers yet) · the Superpowers experiments
(trial-gated, PRD) · a missing-note resume on a fresh clone · TASK-723 and TASK-724 (blocked on measurements) · TD-334.

## Members

- docs/work/todo/TASK-737-tick-box-refuses-a-malformed-sprint-stamp.md
- docs/work/todo/TASK-738-remove-kimi-code-cli-support.md
- docs/work/todo/TASK-739-prime-advises-closing-a-finished-sprint.md
- docs/work/todo/TASK-740-explain-a-lone-todo-md-before-migrate.md
- docs/work/todo/TASK-741-first-promise-and-first-command-match-quick.md
- docs/work/todo/TASK-742-ship-the-second-session-demo.md
- docs/work/todo/TASK-743-add-antigravity-deepseek-harness-deep-code-cli.md
- docs/work/todo/TASK-744-run-and-publish-the-host-matrix.md

## Plan

### T1 — Refuse an empty, malformed or duplicate sprint stamp before tick-box writes `[size: S · risk: med · class: execution · HITL · J1]`
Layers: `scripts/lib/tick-box.ts` · `evals/run-record-line-fixtures.ts` · `CHANGELOG.md`
Depends-on: none
Cites: TASK-737 · `docs/research/second-session-review-prd.md` § Findings A
A malformed stamp today ticks the box and skips the freeze and layers checks with exit 0. The review's patch is the
starting point; Tier G other, so a red-first fixture per case and one run on a real artifact.

**Acceptance:** an empty, malformed or duplicate `sprint:` field exits 2 with the file byte-identical, while a valid
stamp still reaches both checks and an unstamped task still ticks standalone.

### T2 — Remove Kimi Code CLI support `[size: S · risk: low · class: execution · HITL · J1]`
Layers: `.kimi-plugin/` · `README.md` · `INSTALL.md` · `GUIDE.md` · `docs/architecture/overview.md` · `docs/development/setup.md` · `scripts/lib/check-layers-observed.ts` · `scripts/lib/check-manifest-lockstep.sh` · `scripts/qa-check.sh` · `evals/run-layout-fixtures.ts` · `evals/run-manifest-lockstep-fixtures.sh` · `evals/run-layers-observed-test-fixtures.ts` · `docs/LEARNINGS.md` · `CHANGELOG.md`
Depends-on: none
Cites: TASK-738 · EPIC-028 D4 · `docs/product/governance-roadmap-2026-2027.md` (census exclusion)
A deletion with no unknowns, run first so the later census of the old pitch never meets the Kimi manifest.

**Acceptance:** `.kimi-plugin/` is gone, a census outside the named exclusions finds no Kimi reference, and the
lockstep and layout fixtures still fail on their seeded cases.

### T3 — Advise closing a finished sprint before new work `[size: S · risk: low · class: execution · HITL · J1]`
Layers: `skills/prime/SKILL.md` · `skills/flow/SKILL.md` · `skills/orchestrator/references/mode-choice.md` · `docs/work/evidence/TASK-739/` · `CHANGELOG.md`
Depends-on: none
Cites: TASK-739 · `docs/research/second-session-review-prd.md` § Findings D
One definition of finished (every member in `done/` or `cancel/`) across the three entry points, exercised on a scratch repo.

**Acceptance:** on a scratch repo with a finished sprint and an all-blocked backlog, prime's `Next:` names close, and a
member still in `review/` keeps mode advice.

### T4 — Explain a lone TODO.md and offer a standalone route before migrate `[size: S · risk: low · class: execution · HITL · J1]`
Layers: `skills/prime/SKILL.md` · `skills/orchestrator/SKILL.md` · `skills/orchestrator/references/mode-choice.md` · `skills/flow/SKILL.md` · `skills/task-decomposer/SKILL.md` · `skills/triage/SKILL.md` · `skills/handoff/SKILL.md` · `skills/lean-doc-generator/SKILL.md` · `README.md` · `INSTALL.md` · `GUIDE.md` · `docs/work/evidence/TASK-740/` · `CHANGELOG.md`
Depends-on: T3
Cites: TASK-740 · `docs/research/second-session-review-prd.md` § Findings C1 · L-341
The existence-only rule stays (owner ruling C1). Every shipped file that restates the refusal is in Layers up front, per
L-341, so a restatement found at review is in scope.

**Acceptance:** on an unrelated-checklist repo the documented quick command explains the TODO.md reading and runs an
offered standalone skill with TODO.md byte-identical; true v1 and mixed still get migrate.

### T5 — Make the first promise and first command match what quick does `[size: S · risk: low · class: execution · HITL · J2]`
Layers: `README.md` · `INSTALL.md` · `GUIDE.md` · `.claude-plugin/plugin.json` · `.claude-plugin/marketplace.json` · `.codex-plugin/plugin.json` · `docs/work/evidence/TASK-741/` · `CHANGELOG.md`
Depends-on: T2, T4
Cites: TASK-741 · EPIC-028 D2 · ADR-011
J2 for the GitHub About, which only the owner changes.

**Acceptance:** README, every manifest and the observed GitHub About carry D2's line; the first example is the fully
qualified quick command; the old line survives nowhere outside CHANGELOG and archives.

### T6 — Ship the second-session demo as an in-repo example `[size: S · risk: low · class: execution · HITL · J1]`
Layers: `examples/` · `README.md` · `bunfig.toml` · `docs/architecture/overview.md` · `docs/work/evidence/TASK-742/` · `CHANGELOG.md`
Depends-on: T5
Cites: TASK-742 · `docs/research/second-session-review-prd.md` § Findings Demo
The orders fixture from the owner's bundle, kept out of the dist payload and out of the repo's own test run.

**Acceptance:** the independent checks pass 1/4, 2/4 and 4/4 at the three demo points in a disposable copy, and the dist
listing holds no `examples/` path.

### T7 — Add Google Antigravity, DeepSeek Harness and Deep Code CLI `[size: M · risk: med · class: execution · HITL · J1]`
Layers: `.antigravity-plugin/` · `INSTALL.md` · `README.md` · `GUIDE.md` · `docs/architecture/overview.md` · `scripts/lib/check-layers-observed.ts`
  · `scripts/lib/check-manifest-lockstep.sh` · `scripts/build-release-branch.ts` · `evals/run-layout-fixtures.ts` · `evals/run-manifest-lockstep-fixtures.sh` · `evals/run-layers-observed-test-fixtures.ts` · `evals/build-release-branch.test.ts` · `examples/second-session/TRY-IT.md` · `docs/work/evidence/TASK-743/` · `CHANGELOG.md`
Depends-on: T2, T5, T6
Cites: TASK-743 · EPIC-028 D4
Only Antigravity gets a manifest; DeepSeek Harness documents none, so it shares Deep Code CLI's skills-folder route.
The manifest directory name is provisional until G2 reads Antigravity's docs; correct this Layers line then (log first).

**Acceptance:** the Antigravity manifest resolves all 16 skills and stays in lockstep, each changed guard fails on its
seeded case, and INSTALL documents the manifest and skills-folder routes with their branches.

### T8 — Run and publish the host matrix, with a same-machine second-session run `[size: M · risk: low · class: execution · HITL · J2]`
Layers: `INSTALL.md` · `README.md` · `docs/work/evidence/TASK-744/` · `CHANGELOG.md`
Depends-on: T7
Cites: TASK-744 · `docs/research/second-session-review-prd.md` § Host set
The owner runs each host; nothing is claimed that was not observed.

**Acceptance:** INSTALL's host table holds an observed row for every host (unverified only for Deep Code CLI or a step
blocked by a recorded failure), and Trial B shows a fresh session naming scope, passes, the failing check and next step.

## Owner-action checklist

- [ ] T5: approve the GitHub About change to D2's line.
- [ ] T8: have Claude Code, Codex, Antigravity and DeepSeek Harness installed, and run each host's steps with the agent.
- [ ] After close and the release prep: publish per `docs/deployment/deployment-guide.md` § Release steps (dist first).

## Decisions (pre-locked)

- **D1** — Shared files have one order, the Plan order: `CHANGELOG.md` T1 to T8; `README.md` and `INSTALL.md` T2, T4,
  T5, T6, T7, T8; `skills/prime/SKILL.md`, `skills/flow/SKILL.md` and mode-choice T3 then T4; the lockstep, layout and
  layers fixtures T2 then T7. A later task stages its hunks with `git add -p` and reads `git diff --cached` (L-042).
- **D2** — Tiers: T1 and T7 are other G (red-first must-FAIL fixture per check plus one run on the real artifact); T2 and
  T6 are X (retained fixtures); T3, T4, T5 and T8 are P. T3 and T4 change shipped skills and take the Codex review the
  owner requires for shipped-skill changes.
- **D3** — The release kind (PATCH, or a MINOR that EPIC-028 D1 would need waived) is ruled at this sprint's batch G2.

## Assumptions

- **A1** — `skills/orchestrator/SKILL.md` is at 140 lines and `skills/prime/SKILL.md` at 132, so T3 and T4 add no net
  line to the orchestrator file and keep prime within ~140. *Confirm: `wc -l` at each task's G2.*
- **A2** — Antigravity's manifest path and shape come from its own docs; DeepSeek Harness's skills folder
  (`~/.agents/skills` or `~/.dsh/skills`) comes from unofficial sources. *Confirm: T7's G2 (docs) and T8's run.*
- **A3** — The installed plugin serves 2.30.3 text, so a shipped-skill exercise in T3 and T4 applies the edited text by
  reading it, or loads the live checkout, and its tick says which. *Confirm: each tick.*

## Execution Log

> **Lives in its own file** — [`logs/SPRINT-195-the-second-session-first-slice.md`](logs/SPRINT-195-the-second-session-first-slice.md).

## Files Changed

| File | Task | Change (WHY) | Risk | Test |
|------|------|--------------|------|------|
| `scripts/lib/tick-box.ts` · `evals/run-record-line-fixtures.ts` | T1 | refuse an unusable `sprint:` stamp before writing | med | record-line fixtures 131/0, 3 red first |
| `.kimi-plugin/` (deleted) · lockstep, layout, layers guards and fixtures · README · INSTALL · GUIDE · overview · setup · LEARNINGS rule | T2 | Kimi support ends (D4) | low | fixtures green, seeded FAILs by name |
| `skills/prime/SKILL.md` · `orchestrator/references/mode-choice.md` | T3 | one finished-sprint definition; prime names close first | low | 4-state scratch exercise, Codex R2 CLEAR |
| prime · orchestrator · flow · task-decomposer · triage · handoff · lean-doc-generator SKILL.md · mode-choice · README | T4 | explain a lone TODO.md from a listing; offer a standalone route | med | real `claude -p` on 4 shapes; store fixtures green |
| README · INSTALL · `.claude-plugin/*.json` · `.codex-plugin/plugin.json` · GitHub About | T5 | D2's line; fully qualified first command | low | census 0; `gh repo view` |
| `examples/second-session/` · `bunfig.toml` · README · overview | T6 | in-repo demo outside payload and test run | low | 1/4, 2/4, 4/4; bun test, dist listing |
| `.antigravity-plugin/plugin.json` · lockstep/layout/layers guards and builder test · INSTALL · README · GUIDE · overview · TRY-IT | T7 | Antigravity manifest; skills-folder hosts | med | layout 43/0, lockstep, builder 10/0 |
| INSTALL § Host status · evidence | T8 | observed host matrix | low | Trial B 4/4; TASK-745 filed |

## Retro

**Retrieval check** — no miss. L-341 drove T4's up-front census of every refusal restatement (none surfaced late); L-277's
`--plugin-dir` trap was met and worked around in T8; L-284 (run the changed skill for real) was confirmed by T4. No
contradiction with a prior L-NNN or ADR.

**Cost** — shape: coordinator inline for T3, T4, T5 and T8; Codex gpt-6.2-sol built T1, T2, T6, T7 in worktrees
(67,669 + 79,588 + 66,133 + 115,750 = 329,140 tokens); Codex reviews T3 (9,017 + one uncounted round) and T4 (14,618 +
14,158); three Sonnet fresh readers (builder check, two exercises); headless proof runs about 5.3 USD (T4 2.93, T8 about
2.4) plus T8's Codex turns (one counted, 21,695). Claude session tokens: unavailable (an attended session writes no cost
row, L-333). 8 members delivered.

**Worked**
- The G2 builder check caught 8 design-vs-Done-when contradictions before any build; two needed an owner ruling, the rest
  were settled in the design.
- Real host dispatch found what reading could not: T4's agent opening TODO.md (fixed) and T8's headless default-to-yes
  (TASK-745).
- The hybrid route: Codex built the code-heavy tasks; Claude reviews found two doc problems in T7 that the build's own
  checks could not see.

**Friction**
- The host's outbound network dropped for about an hour; the first three Codex launches failed with no work done.
- Codex's sandbox could not read the parent checkout for `bun test` (T6) or write `.git` (T8); the coordinator ran those.
- T7's build compressed overview prose past what the 150-line cap needed (restored); T2/T5's frozen censuses could not
  pass (L-342).
- The owner's interactive T8 run was too manual; the rest was automated headless with replies typed as follow-up turns.

**Pattern candidate** — L-342 (census Done-when names its exclusions) and L-343 (prove a gate headless with a decline),
both count 1; L-284 and L-277 now count 2, due for promotion at the next promote.

**Buckets routed** — Shipped → CHANGELOG `## Unreleased` (Added, Removed, Fixed with root causes, Known issues). Tech debt →
TD-336 (Windows-only epic-archive parity failure), TD-337 (TRY-IT host lines stale). Follow-ups → TASK-746 (remaining host
rows), TASK-747 (decline option in the one-off popup), both `origin: close-retro`; TASK-745 was filed during T8. Learnings →
L-342, L-343; L-284 and L-277 bumped.
