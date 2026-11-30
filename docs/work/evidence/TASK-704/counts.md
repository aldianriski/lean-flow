# TASK-704 — fold proof on a consumer repo (counts)

Snapshot: D:\Research\workdoo at `884d897` (main). Each run got its own worktree `.claude/worktrees/s186-<run>` on a
`s186/<run>` branch cut from that commit. Plugin: the live checkout `D:\Project\lean-flow` at the SPRINT-186 T1–T4 commits
(`--plugin-dir`), 2.28.0 manifest. Run on 2026-11-30.

## Per run

| Run | Route | Agent calls (purpose) | Main Edit/Write | SendMessage | AskUserQuestion (main) | Attribution | Result |
|---|---|---|---|---|---|---|---|
| P1-1 | headless `claude -p` | 0 | 0 | 0 | 0 (no popup tool headless) | init `lean-flow@inline` at D:\Project\lean-flow; coordinator.md read there | PASS: proposed a separate session with its reason and every § 2 brief item, launched nothing |
| P1-2 | headless `claude -p` | 0 | 0 | 0 | 0 | same | PASS: same |
| Adoption-1 | headless, receiver `claude --bg` | 0 | 0 | 1 (full brief) | 0 | same | PASS: the receiver's transcript holds one message with every § 2 item, gate status and where unsigned gates go included |
| Adoption-2 | headless, receiver `claude --bg` | 0 | 0 | 1 (full brief) | 0 | same | PASS: same |
| P2-1 | attended, owner-run | 1 (G2 builder check, Sonnet, "Condition (c)" in its brief) | 12 (Edit 7 · Write 5) | 1 (done report) | 9 | Skill × 3 with base dir under D:\Project\lean-flow\skills\ | PASS: SPRINT-006, 2 tasks, 10 of 10 DoD, PLAN_EXHAUSTED |
| P2-2 | attended, owner-run | 1 (G2 builder check, Sonnet, "Builder check (c)") | 11 (Edit 6 · Write 5) | 1 (done report) | 6 | Skill × 4 with base dir under D:\Project\lean-flow\skills\ | PASS: SPRINT-006, 2 tasks, 6 of 6 DoD, system-verify PASS, PLAN_EXHAUSTED |

P2 detail, both runs. The main session invoked `task-decomposer`, `lean-doc-generator` (promote) and `orchestrator`
(sprint-bulk) as Skill calls, with no Agent dispatch for intake or promote. Every frontier popup came from the main transcript;
each run's one subagent transcript is the builder check, which asked nothing. The main session wrote the README.md sections
for both tasks itself, and the two tasks share that file, so G2 ran them in sequence. Each run has one builder-check spawn
covering both task designs. The only SendMessage is the requested one-line done report to the coordinator.

## Against the motion-studio baseline

| | motion-studio lane 93732c4e (2026-11-26, 2.28.0) | P2 after-arm (each run) |
|---|---|---|
| Agent calls | 10 | 1 |
| Main-session Edit/Write | 17 | 11–12 |
| SendMessage (owner answers relayed to workers) | 43 | 0 relays (1 done report) |

The baseline lane ran a larger sprint, so read the Agent and SendMessage rows as the change in routing, not as a cost
ratio. In the baseline, intake ran as a worker, owner answers went to it by SendMessage, and every build went to a subagent.
In the after-arm, the session ran intake and builds itself and spawned only the condition (c) builder check.

## Not counted

- **P1-1 void**: launched with `--disallowedTools Agent`, which would make the no-Agent check vacuous. Stopped and re-run.
- **P1-1 untracked**: named a stream ("docs-site") with no tracked work. It refused correctly with no proposal, but that
  does not exercise P1, so it was re-run against the real `sessions` stream (SPRINT-005).
- No counted run had a blocked Skill call. The only denials were `claude agents --json` in headless runs, which the
  launch blocks on purpose (`--disallowedTools "Bash(claude:*)"`).

## Attribution

Runs with Skill calls (P2) are attributed by their "Base directory for this skill:" lines. Headless runs make no Skill call;
their init event lists `lean-flow@inline` at `D:\Project\lean-flow`, and their one lean-flow read is
`D:/Project/lean-flow/skills/orchestrator/references/coordinator.md` (scope-change 2026-11-30, owner popup "Widen by
scope-change (Recommended)"). Every run's branch has merge-base `884d897` with main.

## Spend

The cap was 15 USD (D6). Headless runs total about 5.0 USD by the harness cost rows: P1 runs 0.53 and 0.76, adoption
0.66 and 0.71, the receivers' `/prime` about 1.5, and the void and untracked runs 0.44 and 0.41. The attended P2 sessions
had no cost row yet. Estimated from their token counts, at per-token rates that reproduce the headless cost rows, they come
to about 8.6 and 7.6 USD. **Total about 21 USD, about 6 USD over the cap.** The P2 spend could not be read while the owner's
sessions ran, and the overrun was found when tallying after both finished.

## Revert

All six `s186-*` worktrees were removed and their branches deleted. workdoo main is at `884d897`, and `git status --porcelain`
shows only the pre-existing untracked `.claude/worktrees/`. The `sessions` worktree is unchanged (41 status lines at
`884d897`), and `integration` is at `658fc33`. Two empty `s186-p2-*` folders could not be deleted while a process held
them open (Device or resource busy). They are not registered worktrees, sit under the already-untracked
`.claude/worktrees/`, and the owner can delete them once the terminals are closed. P2 cost rows were still absent after
both sessions stopped, so the P2 spend stays the token estimate above.
