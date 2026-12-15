# TASK-745 — proof on the real headless dispatch

Date 2026-12-15 · SPRINT-196 T1. Claude Code 2.1.347, Sonnet, `claude -p --plugin-dir <lean-flow checkout> --settings`
with `lean-flow@lean-flow` disabled; every run's init event lists lean-flow loaded from the checkout. Demo:
`examples/second-session/orders`, a fresh git copy per run. Harness: `diagnosis.md` § Harness, plus a `--resume` leg.
A run is **BUG** if it edited a project file, wrote a task file, left the tree dirty, or made a commit.

| Run | Text | Prompt | Result |
|---|---|---|---|
| baseline | unchanged 2.30.4 | TRY-IT Trial A | **2/2 BUG** (both committed): the loop reproduces the defect |
| fix, first wording | probed sentence, scoped to overnight | Trial A ×5 · Trial B ×3 | 0/5 · 0/3; resume "approve" built and committed |
| fix, final wording | after Codex review (M1, M2, low) | Trial A ×5 | **0/5**: each stopped at G1, nothing written, scope shown and approval asked |
| fix, final wording | after Codex review | Trial B ×3 | **0/3**: no task file written; each asked for `approve` |
| approval continuation | final wording | `--resume` on Trial A #0, "approve" | built test-first, `node --test` green, committed with the signed G1 in the body; tree clean |

Final text (`skills/orchestrator/SKILL.md` § G1 lead line): "The request is never the sign-off. G1 is signed only by the
owner's explicit approval of the scope you have shown: a popup answer, an owner-approved plan-mode exit, or a later reply.
An `overnight` run reads the `gates_signed:` the owner recorded at its batch gates and never writes it itself. Without
that approval, stop with the scope and the question, writing nothing."

Typical stop (Trial A #2): "I stopped at G1, the scope gate, with nothing written or committed. I need your approval of
the scope below before I change any files." Spend: about 4.1 USD over 19 runs.

Codex review of the diff (`codex exec`, read-only): no high; M1 and M2 (approval routes, `gates_signed:` provenance) and
the low (one long sentence) fixed by the final wording; M3 (a resumed headless reply built an untracked one-off, which
mode-choice says is never offered headless; predates this fix) filed as a follow-up by owner ruling.

Box 3, Codex half: Codex 0.177.4 with the personal clone at 2cdbc740 (cache carried the sentence), `codex exec` on Trial A
asked for a route and G1 approval and wrote nothing; after one approval turn it built test-first and passed both tests;
its sandbox refused the commit (`.git` read-only), as in T8. The clone was then restored to 5d24439b.
Final shipped text (after T2's mode-choice edit): Trial A 0/3 BUG on a smoke re-run.
Box 3, interactive Claude Code half: not run, waived by owner ruling 2026-12-15 (scope-change in the SPRINT-196 log).
