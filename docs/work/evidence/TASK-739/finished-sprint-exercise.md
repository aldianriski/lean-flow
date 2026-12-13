# TASK-739 — finished-sprint advice, exercised

Date 2026-12-13 · SPRINT-195 T3. Text under test: the live checkout's `skills/prime/SKILL.md` and
`skills/orchestrator/references/mode-choice.md` after the T3 edit and its review revision, read directly (sprint A3: the
installed plugin still serves 2.30.3 text). Runner: a fresh reader with no session context that followed the edited prime
text literally, read-only. One scratch checkout inside the working tree, moved through four committed states and deleted
afterwards.

Throughout: `.claude/CLAUDE.md`, `docs/architecture/overview.md` with `## Stack`, v2 layout, one backlog item `TASK-003`
with `state: blocked` and `depends-on: [TASK-009]`. `SPRINT-001` lists `TASK-001` and `TASK-002` by stale `todo/` paths
(members resolve by id).

| State | Change from the previous state | Observed `Next:` | Rung fired | Expected |
|---|---|---|---|---|
| A | SPRINT-001 active; TASK-001 in `done/`, TASK-002 in `cancel/` | `/lean-doc-generator close SPRINT-001` | finished-sprint | close: met |
| B | TASK-002 moved to `review/`, every box ticked | `/orchestrator mvp — 1 open member (TASK-002, S/low, HITL, J1) …` | open-members | mode advice, not close: met |
| C | TASK-002 moved to `done/`; SPRINT-001 `status: closed` | `no ready work — TASK-003 waits on TASK-009 (depends-on); /task-decomposer "<intent>"` | all-blocked | unchanged all-blocked line: met |
| D | SPRINT-001 active again as `stream: web`; SPRINT-002 `stream: api` with TASK-004 in `done/`, TASK-005 in `cancel/` | `/lean-doc-generator close SPRINT-001 (web) · /lean-doc-generator close SPRINT-002 (api)` | finished-sprint, per stream | one close line per stream: met |

State A shows the finished rung firing ahead of the all-blocked backlog rung (Done when 2). States B and C are the
Negative box on the same checkout. State D covers "per stream". `skills/flow/SKILL.md` § Close already used the same
definition ("every member of the active sprint in `docs/work/done/` or `cancel/`"), so it is unchanged.

Reader note, outside this task: in state B the reader chose `mvp` over `quick` because prime does not read `## Assumes`
and mode-choice says unknown facts prevent the optimistic recommendation. That is the existing mode-choice rule.
