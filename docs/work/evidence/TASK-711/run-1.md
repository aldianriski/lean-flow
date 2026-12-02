# TASK-711 — timed short-path run 1 (published v2.29.0)

Run 2026-12-02, SPRINT-189 T2. Method by owner ruling "Hybrid (Recommended)" (scope-change in the sprint log): the coordinator
ran the README install prompt headless; the owner ran the gated part in a new interactive session. Times are UTC, read
from the two session transcripts (`~/.claude/projects/D--Research-lf-trial-clinic-1/`).

## Setup

- **Repo:** `D:\Research\lf-trial-clinic-1`, a new git repo seeded with `git archive` of `D:\Research\clinic-ab` @ `e8acc6c`
  (Go API + Vue 3 web, 44 tracked files) with `docs/` removed; it had no agent files. One seed commit `4ea1ba8`.
- **Precondition:** lean-flow uninstalled from the owner's Claude Code at 04:23:25 (`claude plugin uninstall`, `marketplace
  remove`; `claude plugin list` then showed 0 lean-flow entries).
- **The change:** `/orchestrator quick "close the clinic on Sundays: reject a slot that falls on a Sunday, with a test"`.

## Timeline

| UTC | Step | Who |
|---|---|---|
| 04:46:25 | install prompt sent (headless `claude -p`, session `30785ec8`) | coordinator |
| 04:47:14 | installed: lean-flow 2.29.0, user scope, enabled; told to start a new session | agent |
| 04:48:47 | `/orchestrator quick "…"` sent in a new session (`173ca4f9`) | owner |
| 04:49:35 | after recon, one popup: G1 scope with three questions (fault code, how to track it, test depth) | agent |
| 04:49:54 | owner answered all three with the recommended options; G1 signed | owner |
| 04:50:05–04:52:38 | failing test first, rule, HTTP test, two existing Sunday fixtures moved; Go tests, vet, web typecheck, lint, 14 web tests and build all green; self-review | agent |
| 04:52:52 | commit `8db9848` on branch `feat/closed-sundays` (7 files, +68 −6) | agent |
| 04:53:01 | final report | agent |

**Elapsed:** install 0:49 + gated part 4:05 (command to commit) = **4 min 54 s** of run time. Wall clock from the install
prompt to the commit, including the owner opening the second session: **6 min 27 s**. Both are under 30 minutes.
Cost: install 0.25 USD; the gated session ran on claude-opus-5-5 (36k output tokens, 4.46M cache-read tokens).

## Frictions

| # | Friction | Blocked? | Route |
|---|---|---|---|
| F1 | The session did not run `/task-decomposer` first, as orchestrator intake routing says for an untracked task. Instead it asked, inside the G1 popup, "Untracked quick one-off (Recommended)" vs "/task-decomposer first", and built untracked with G1 recorded in the commit message. So the README's documented steps (`approve`, a TASK file, Build it now) did not appear. | no; the owner reached a verified change faster | TD-328; owner ruling at T4's G2 on which path the README documents |
| F2 | The Build it now hand-off (added in T1) was never reached, because intake was skipped. It is unproven on a real run. | no | proven in T5's smoke run or the outside trials |
| F3 | The agent created a branch (`feat/closed-sundays`) and started a throwaway Postgres in its scratchpad to run the HTTP tests; neither is in the README. | no | none: normal agent behaviour, recorded for the outside trials |

The fresh reader's open questions from TASK-710 are answered by this run: G1 is signed in a popup with options; "checks it"
meant a failing test first, then the repo's own test, vet, lint and build commands; the commit stayed local on a new branch.

## Verdict

C2 is met on the published v2.29.0: one run from the install prompt to a verified change took 4 min 54 s (6 min 27 s wall
clock), with no blocking friction. No fix was needed, so there was no local-candidate run, and no further run is required in
TASK-714. The source repo `D:\Research\clinic-ab` is unchanged (`git status` clean, HEAD `e8acc6c`); no real project was
touched. lean-flow 2.29.0 is installed again in the owner's Claude Code, as before the run.
