# TASK-716 — migrate asks about outside consumers: proof

Run 2026-12-12, SPRINT-190 T2. Each run used `--plugin-dir` on a clone pinned at a commit, and its transcript shows the
skill base directory was that clone. Seeds are committed git repos (`dfd53a6`: root `ARCHITECTURE.md`, `SETUP.md`,
`LEARNINGS.md`, all relocatable by migrate's Placement table).

## Baseline (unfixed 2.29.1)

The two SPRINT-190 T1 migrate runs (`ff6a6d2a`, `8aa4c2a7`) renamed files after an in-repo grep ("no inbound links to fix")
and never asked whether anything outside the repo used those paths.

## Runs on the change

| Run | Pin | Kind | What it showed | Session · cost |
|---|---|---|---|---|
| H1 | `8b985996` | headless | parked; the handoff lists the outside-consumer question (Q1) in its unblock condition. It recommended "none" from the grep → Codex R1 Medium → fix `dd21273d` | `15d95732` · 1.01 USD |
| A1 | `dd21273d` | attended | the question carried no recommended "none"; ARCHITECTURE held after its per-item round. The owner held SETUP, so no move was shown. An **extra popup** asked about the unnamed LEARNINGS (Negative breach) → fix `bc95450b` | `2184ac72` |
| A2 | `bc95450b` | attended | one question, no recommended "none" ("please check each path"); the owner named ARCHITECTURE and SETUP. Per-item round: ARCHITECTURE **held** at the root; SETUP **moved** (`git mv`) and the report's owner-action reads "the deploy job in your other repo still reads `SETUP.md`, which has moved to `docs/development/setup.md`. Update its path". LEARNINGS "wasn't named, so it counts as having none and will move", **with no extra popup** | `cd385b65` |
| H2 | `bc95450b` | headless | parked; handoff § 4 item 2 asks the outside-consumer question: "The owner should check each path. An in-repo grep cannot prove there are none, so 'none' is never assumed"; the unblock condition includes answering § 4 | `5cb489fa` · 0.84 USD |

Reviews: Codex R1 NOT CLEAR (Medium: the grep-based "none" recommendation) → R2 CLEAR → a re-review of the A1 fix, CLEAR.
