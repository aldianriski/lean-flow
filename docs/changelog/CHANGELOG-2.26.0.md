---
owner: Maintainer
last_updated: 2026-11-30
status: current
update_trigger: rotated out of the root CHANGELOG at a new MINOR (STANDARD §11)
---

# lean-flow — Changelog v2.26.x (rotated)

> Rotated verbatim from the root `CHANGELOG.md` at the **v2.29.0 release** (2026-11-30). §11 keeps the
> current and previous minor inline (2.29.x and 2.28.x); v2.26.x should have rotated at v2.28.0 and moves now.

## v2.26.0 — the dispatch trial is ruled: one opt-in cell kept, the rest back to defaults (2026-11-20)

**MINOR** — no new skill; the roster stays at 16, and the standard is spec 0.21.0. Restart the session after installing.
Released on a Codex review of the shipped diff since v2.25.0 (R1 CLEAR; its one Low, trial figures in the shipped cell
table, was fixed before the bump) and the off-host gate. SPRINT-181 (TASK-671) carries the per-cell evidence; its RTK and
graphify trials ship nothing (graphify Drop, RTK inconclusive, EPIC-026 closed).

- **`/orchestrator`: the model-and-effort trial is ruled. Only the intake draft check (strongest tier, blind Codex pair) is kept, opt-in per host; the other cells return to their defaults and the `dispatch-trial` declaration is retired (ADR-010, TASK-671).**
